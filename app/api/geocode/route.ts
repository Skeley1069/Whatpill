import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const address = searchParams.get("address")

  if (!address) {
    return NextResponse.json({ error: "Address is required" }, { status: 400 })
  }

  try {
    const apiKey = process.env.GOOGLE_GEOCODING_API_KEY
    if (!apiKey) {
      console.warn("Google Geocoding API key not configured, using mock data")
      return getMockGeocode(address)
    }

    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&components=country:AU&key=${apiKey}`,
    )

    if (!response.ok) {
      throw new Error(`Google Geocoding API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.status !== "OK") {
      if (data.status === "ZERO_RESULTS") {
        return NextResponse.json({ error: "Address not found" }, { status: 404 })
      }
      throw new Error(`Google Geocoding API status: ${data.status}`)
    }

    if (data.results.length === 0) {
      return NextResponse.json({ error: "Address not found" }, { status: 404 })
    }

    const location = data.results[0].geometry.location
    const formattedAddress = data.results[0].formatted_address

    // Validate that result is in Australia
    const addressComponents = data.results[0].address_components
    const isAustralia = addressComponents.some(
      (component: any) => component.types.includes("country") && component.short_name === "AU",
    )

    if (!isAustralia) {
      return NextResponse.json({ error: "Please enter an Australian address" }, { status: 400 })
    }

    return NextResponse.json({
      lat: location.lat,
      lng: location.lng,
      formatted_address: formattedAddress,
    })
  } catch (error) {
    console.error("Error geocoding address:", error)

    // Fallback to mock data
    return getMockGeocode(address)
  }
}

// Mock geocoding for common Australian locations
function getMockGeocode(address: string) {
  const mockLocations: Record<string, { lat: number; lng: number; formatted_address: string }> = {
    sydney: { lat: -33.8688, lng: 151.2093, formatted_address: "Sydney NSW, Australia" },
    melbourne: { lat: -37.8136, lng: 144.9631, formatted_address: "Melbourne VIC, Australia" },
    brisbane: { lat: -27.4698, lng: 153.0251, formatted_address: "Brisbane QLD, Australia" },
    perth: { lat: -31.9505, lng: 115.8605, formatted_address: "Perth WA, Australia" },
    adelaide: { lat: -34.9285, lng: 138.6007, formatted_address: "Adelaide SA, Australia" },
    canberra: { lat: -35.2809, lng: 149.13, formatted_address: "Canberra ACT, Australia" },
    hobart: { lat: -42.8821, lng: 147.3272, formatted_address: "Hobart TAS, Australia" },
    darwin: { lat: -12.4634, lng: 130.8456, formatted_address: "Darwin NT, Australia" },
  }

  const searchKey = address.toLowerCase()
  for (const [key, location] of Object.entries(mockLocations)) {
    if (searchKey.includes(key)) {
      return NextResponse.json(location)
    }
  }

  // Default to Sydney if no match
  return NextResponse.json(mockLocations.sydney)
}
