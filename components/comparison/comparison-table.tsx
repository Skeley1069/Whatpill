"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Star, DollarSign, Shield, MapPin, AlertTriangle, Download, Share } from "lucide-react"
import type { ContraceptivePill } from "@/lib/types"

interface ComparisonTableProps {
  pills: ContraceptivePill[]
  isOpen: boolean
  onClose: () => void
  onRemovePill: (pillId: string) => void
}

export default function ComparisonTable({ pills, isOpen, onClose, onRemovePill }: ComparisonTableProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  const getPillTypeColor = (type: string) => {
    switch (type) {
      case "Combined Pill":
        return "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
      case "Mini Pill":
        return "bg-gradient-to-r from-teal-500 to-cyan-500 text-white"
      case "Emergency Pill":
        return "bg-gradient-to-r from-orange-500 to-red-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const exportComparison = () => {
    const comparisonData = pills.map((pill) => ({
      name: pill.name,
      brand: pill.brand,
      type: pill.type,
      price: pill.price,
      rating: pill.rating,
      effectiveness: pill.effectiveness,
      activeIngredients: pill.activeIngredients,
      sideEffects: pill.sideEffects.join(", "),
    }))

    const csvContent = [
      Object.keys(comparisonData[0]).join(","),
      ...comparisonData.map((row) => Object.values(row).join(",")),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "pill-comparison.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const shareComparison = async () => {
    const pillNames = pills.map((p) => p.name).join(", ")
    const shareText = `Comparing contraceptive pills: ${pillNames} on PillCompare AU`

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Pill Comparison - PillCompare AU",
          text: shareText,
          url: window.location.href,
        })
      } catch (err) {
        console.log("Error sharing:", err)
      }
    } else {
      navigator.clipboard.writeText(`${shareText} - ${window.location.href}`)
      alert("Comparison link copied to clipboard!")
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-7xl max-h-[90vh] overflow-hidden bg-white">
        <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-800">Pill Comparison ({pills.length} pills)</CardTitle>
              <p className="text-gray-600 mt-1">Compare contraceptive pills side by side</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={exportComparison}>
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" size="sm" onClick={shareComparison}>
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto max-h-[calc(90vh-120px)]">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700 min-w-[200px]">Feature</th>
                  {pills.map((pill) => (
                    <th key={pill.id} className="text-center p-4 min-w-[250px] relative">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <div className="text-left">
                            <div className="font-bold text-gray-800">{pill.name}</div>
                            <div className="text-sm text-gray-600">{pill.brand}</div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onRemovePill(pill.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                        <Badge className={`${getPillTypeColor(pill.type)} text-xs`}>{pill.type}</Badge>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {/* Price */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      Price
                    </div>
                  </td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="font-bold text-green-600 text-lg">${pill.price}</div>
                      <div className="text-xs text-gray-500">{pill.priceUnit}</div>
                    </td>
                  ))}
                </tr>

                {/* Rating */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-600" />
                      User Rating
                    </div>
                  </td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="flex justify-center mb-1">{renderStars(pill.rating)}</div>
                      <div className="font-medium">{pill.rating}/5</div>
                      <div className="text-xs text-gray-500">({pill.reviewCount} reviews)</div>
                    </td>
                  ))}
                </tr>

                {/* Effectiveness */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-blue-600" />
                      Effectiveness
                    </div>
                  </td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="font-bold text-blue-600 text-lg">{pill.effectiveness}</div>
                    </td>
                  ))}
                </tr>

                {/* Active Ingredients */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">Active Ingredients</td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="text-sm">{pill.activeIngredients}</div>
                    </td>
                  ))}
                </tr>

                {/* Prescription Required */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">Prescription Required</td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <Badge variant={pill.prescriptionRequired ? "destructive" : "secondary"}>
                        {pill.prescriptionRequired ? "Yes" : "No"}
                      </Badge>
                    </td>
                  ))}
                </tr>

                {/* Availability */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-purple-600" />
                      Availability
                    </div>
                  </td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="flex flex-wrap justify-center gap-1">
                        {pill.availability.slice(0, 3).map((state) => (
                          <Badge key={state} variant="outline" className="text-xs">
                            {state}
                          </Badge>
                        ))}
                        {pill.availability.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{pill.availability.length - 3}
                          </Badge>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Common Side Effects */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">Common Side Effects</td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4">
                      <div className="space-y-1">
                        {pill.sideEffects.slice(0, 4).map((effect) => (
                          <div key={effect} className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded">
                            {effect}
                          </div>
                        ))}
                        {pill.sideEffects.length > 4 && (
                          <div className="text-xs text-gray-500">+{pill.sideEffects.length - 4} more</div>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* TGA Approved */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">TGA Approved</td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <Badge variant={pill.tgaApproved ? "secondary" : "destructive"}>
                        {pill.tgaApproved ? "✓ Approved" : "Not Approved"}
                      </Badge>
                    </td>
                  ))}
                </tr>

                {/* ARTG Number */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">ARTG Number</td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="text-sm font-mono">{pill.artgNumber || "N/A"}</div>
                    </td>
                  ))}
                </tr>

                {/* PBS Code */}
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">PBS Code</td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="text-sm font-mono">{pill.pbsCode || "N/A"}</div>
                    </td>
                  ))}
                </tr>

                {/* Last Updated */}
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50">Last Updated</td>
                  {pills.map((pill) => (
                    <td key={pill.id} className="p-4 text-center">
                      <div className="text-xs text-gray-500">{new Date(pill.lastUpdated).toLocaleDateString()}</div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>

        {/* Medical Disclaimer for Comparison */}
        <div className="border-t bg-red-50 p-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-red-800">
              <strong>Comparison Disclaimer:</strong> This comparison is for informational purposes only. Individual
              responses to medications vary significantly. Always consult with a qualified healthcare provider to
              determine the most suitable contraceptive option for your specific health needs and circumstances.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
