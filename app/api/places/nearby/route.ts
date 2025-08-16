import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")
  const radius = searchParams.get("radius") || "10000" // 10km default
  const type = searchParams.get("type") || "pharmacy"

  if (!lat || !lng) {
    return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 })
  }

  try {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY
    if (!apiKey) {
      console.warn("Google Places API key not configured, using mock data")
      return getMockPharmacies(lat, lng)
    }

    // Google Places API call
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=${type}&key=${apiKey}`,
    )

    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      throw new Error(`Google Places API status: ${data.status}`)
    }

    // Transform Google Places data to our pharmacy format
    const pharmacies = data.results.map((place: any) => ({
      id: place.place_id,
      name: place.name,
      address: place.vicinity,
      rating: place.rating || 0,
      reviewCount: place.user_ratings_total || 0,
      placeId: place.place_id,
      lat: place.geometry.location.lat,
      lng: place.geometry.location.lng,
      isOpen: place.opening_hours?.open_now,
      priceLevel: place.price_level,
      types: place.types,
      // Calculate distance from search point
      distance: calculateDistance(
        Number.parseFloat(lat),
        Number.parseFloat(lng),
        place.geometry.location.lat,
        place.geometry.location.lng,
      ),
      // Mock additional data that would come from pharmacy database
      hasStock: Math.random() > 0.3, // 70% chance of having stock
      price: 15.99 + Math.random() * 10, // Random price between $15.99-$25.99
      chain: extractChainName(place.name),
      phone: "Call for details", // Would need Place Details API for real phone
      hours: {
        weekdays: "8:00 AM - 8:00 PM",
        saturday: "9:00 AM - 6:00 PM",
        sunday: "10:00 AM - 5:00 PM",
      },
      services: ["Prescription", "Consultation", "Health Check"],
      lastUpdated: new Date().toISOString(),
    }))

    return NextResponse.json({ pharmacies })
  } catch (error) {
    console.error("Error fetching nearby pharmacies:", error)

    // Fallback to mock data if API fails
    console.log("Falling back to mock data")
    return getMockPharmacies(lat, lng)
  }
}

// Helper function to calculate distance between two points
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Radius of the Earth in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c // Distance in kilometers
  return Math.round(distance * 10) / 10 // Round to 1 decimal place
}

// Extract pharmacy chain name from place name
function extractChainName(placeName: string): string {
  const chains = [
    "Chemist Warehouse",
    "Priceline",
    "Terry White Chemmart",
    "Amcal",
    "Blooms The Chemist",
    "Guardian",
    "Discount Drug Stores",
    "National Pharmacies",
    "Capital Chemist",
    "Cincotta",
  ]

  for (const chain of chains) {
    if (placeName.toLowerCase().includes(chain.toLowerCase())) {
      return chain
    }
  }
  return "Independent Pharmacy"
}

// Fallback mock data function
function getMockPharmacies(lat: string, lng: string) {
  const mockPharmacies = [
    {
      id: "mock_1",
      name: "Local Pharmacy",
      address: "Near your location",
      rating: 4.2,
      reviewCount: 156,
      placeId: "mock_place_1",
      lat: Number.parseFloat(lat) + 0.001,
      lng: Number.parseFloat(lng) + 0.001,
      isOpen: true,
      distance: 0.5,
      hasStock: true,
      price: 16.99,
      chain: "Independent Pharmacy",
      phone: "(02) 1234 5678",
      hours: {
        weekdays: "8:00 AM - 8:00 PM",
        saturday: "9:00 AM - 6:00 PM",
        sunday: "10:00 AM - 5:00 PM",
      },
      services: ["Prescription", "Consultation"],
      lastUpdated: new Date().toISOString(),
    },
  ]

  return NextResponse.json({ pharmacies: mockPharmacies })
}
