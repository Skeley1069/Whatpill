"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  X,
  Star,
  DollarSign,
  Shield,
  MapPin,
  AlertTriangle,
  Calendar,
  User,
  ThumbsUp,
  MessageSquare,
  Plus,
  Info,
} from "lucide-react"
import type { ContraceptivePill } from "@/lib/types"

interface PillDetailModalProps {
  pill: ContraceptivePill | null
  isOpen: boolean
  onClose: () => void
  onAddToComparison: (pill: ContraceptivePill) => void
}

interface Review {
  id: string
  userName: string
  rating: number
  review: string
  date: string
  helpful: number
  verified: boolean
}

// Mock reviews data
const mockReviews: Record<string, Review[]> = {
  "1": [
    {
      id: "r1",
      userName: "Sarah M.",
      rating: 4,
      review:
        "Been using Levlen ED for 6 months now. Initial nausea subsided after the first month. Very reliable and affordable. My periods are much lighter and more regular.",
      date: "2024-01-15",
      helpful: 12,
      verified: true,
    },
    {
      id: "r2",
      userName: "Emma K.",
      rating: 5,
      review:
        "Great pill! No major side effects for me. Easy to remember to take daily. Would definitely recommend to others looking for a reliable option.",
      date: "2024-01-10",
      helpful: 8,
      verified: true,
    },
    {
      id: "r3",
      userName: "Jessica L.",
      rating: 3,
      review:
        "Works well for contraception but I experienced some mood changes in the first few months. Better now but took some adjustment.",
      date: "2024-01-05",
      helpful: 5,
      verified: false,
    },
  ],
  "2": [
    {
      id: "r4",
      userName: "Rachel T.",
      rating: 4,
      review:
        "Yasmin has been great for my skin! Noticed improvement in acne after 3 months. Slightly more expensive but worth it for the anti-androgenic effects.",
      date: "2024-01-20",
      helpful: 15,
      verified: true,
    },
    {
      id: "r5",
      userName: "Amy P.",
      rating: 5,
      review:
        "Love this pill! Minimal side effects and my skin looks amazing. The price is higher but the benefits are worth it.",
      date: "2024-01-18",
      helpful: 9,
      verified: true,
    },
  ],
}

export default function PillDetailModal({ pill, isOpen, onClose, onAddToComparison }: PillDetailModalProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState("")
  const [newRating, setNewRating] = useState(0)

  if (!isOpen || !pill) return null

  const reviews = mockReviews[pill.id] || []

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
        onClick={interactive && onRate ? () => onRate(i + 1) : undefined}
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

  const handleSubmitReview = () => {
    if (newRating === 0 || !newReview.trim()) {
      alert("Please provide both a rating and review")
      return
    }

    // In a real app, this would submit to an API
    alert("Thank you for your review! It will be published after moderation.")
    setShowReviewForm(false)
    setNewReview("")
    setNewRating(0)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden bg-white">
        <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <CardTitle className="text-2xl font-bold text-gray-800">{pill.name}</CardTitle>
                <Badge className={getPillTypeColor(pill.type)}>{pill.type}</Badge>
              </div>
              <p className="text-gray-600 mb-2">
                {pill.brand} • {pill.description}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <span className="font-semibold text-green-600">AU${pill.price}</span>
                  <span className="text-sm text-gray-500">{pill.priceUnit}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex">{renderStars(pill.rating)}</div>
                  <span className="text-sm text-gray-600">({pill.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium">{pill.effectiveness} effective</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => onAddToComparison(pill)} variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Compare
              </Button>
              <Button variant="outline" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Tabs */}
        <div className="border-b">
          <div className="flex">
            {[
              { id: "overview", label: "Overview" },
              { id: "reviews", label: `Reviews (${reviews.length})` },
              { id: "details", label: "Details" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-purple-500 text-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <CardContent className="overflow-y-auto max-h-[calc(90vh-200px)] p-6">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Key Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Key Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active Ingredients:</span>
                      <span className="font-medium text-right">{pill.activeIngredients}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prescription Required:</span>
                      <Badge variant={pill.prescriptionRequired ? "destructive" : "secondary"}>
                        {pill.prescriptionRequired ? "Yes" : "No"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">TGA Approved:</span>
                      <Badge variant={pill.tgaApproved ? "secondary" : "destructive"}>
                        {pill.tgaApproved ? "✓ Approved" : "Not Approved"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ARTG Number:</span>
                      <span className="font-mono text-sm">{pill.artgNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">PBS Code:</span>
                      <span className="font-mono text-sm">{pill.pbsCode}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Availability</h3>
                  <div className="flex flex-wrap gap-2">
                    {pill.availability.map((state) => (
                      <Badge key={state} variant="outline" className="text-xs">
                        <MapPin className="w-3 h-3 mr-1" />
                        {state}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Side Effects */}
              <div>
                <h3 className="font-semibold text-lg mb-3">Common Side Effects</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {pill.sideEffects.map((effect) => (
                    <div key={effect} className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded">
                      {effect}
                    </div>
                  ))}
                </div>
              </div>

              {/* Medical Disclaimer */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-red-800">
                    <p className="font-semibold mb-1">Important Medical Information</p>
                    <p>
                      This information is for educational purposes only. Always consult with a qualified healthcare
                      provider before starting, stopping, or changing any medication. Individual responses to
                      medications vary significantly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === "reviews" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">User Reviews</h3>
                <Button onClick={() => setShowReviewForm(true)} size="sm">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Write Review
                </Button>
              </div>

              {/* Review Form */}
              {showReviewForm && (
                <Card className="border-2 border-purple-200">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-3">Write Your Review</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Your Rating</label>
                        <div className="flex gap-1">{renderStars(newRating, true, setNewRating)}</div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Your Review</label>
                        <Textarea
                          value={newReview}
                          onChange={(e) => setNewReview(e.target.value)}
                          placeholder="Share your experience with this pill..."
                          rows={4}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={handleSubmitReview} size="sm">
                          Submit Review
                        </Button>
                        <Button onClick={() => setShowReviewForm(false)} variant="outline" size="sm">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Reviews List */}
              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No reviews yet</h3>
                    <p className="text-gray-600">Be the first to share your experience with this pill.</p>
                  </div>
                ) : (
                  reviews.map((review) => (
                    <Card key={review.id} className="border border-gray-200">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-500" />
                            <span className="font-medium">{review.userName}</span>
                            {review.verified && (
                              <Badge variant="outline" className="text-xs">
                                <Shield className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex">{renderStars(review.rating)}</div>
                            <span className="text-xs text-gray-500">
                              <Calendar className="w-3 h-3 inline mr-1" />
                              {new Date(review.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-3">{review.review}</p>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-xs">
                            <ThumbsUp className="w-3 h-3 mr-1" />
                            Helpful ({review.helpful})
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Details Tab */}
          {activeTab === "details" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Regulatory Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">TGA Registration:</span>
                      <span className="font-medium">{pill.tgaApproved ? "Approved" : "Not Approved"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ARTG Number:</span>
                      <span className="font-mono">{pill.artgNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">PBS Code:</span>
                      <span className="font-mono">{pill.pbsCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Data Source:</span>
                      <span>{pill.dataSource}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Updated:</span>
                      <span>{new Date(pill.lastUpdated).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-4">Clinical Information</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-gray-600 block mb-1">Active Ingredients:</span>
                      <span className="font-medium">{pill.activeIngredients}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Effectiveness:</span>
                      <span className="font-medium">{pill.effectiveness}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">{pill.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prescription Required:</span>
                      <span className="font-medium">{pill.prescriptionRequired ? "Yes" : "No"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Side Effects */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Side Effects Information</h3>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-yellow-600 mt-0.5" />
                    <div className="text-sm text-yellow-800">
                      <p className="font-medium mb-1">Important Note</p>
                      <p>
                        Not everyone experiences side effects. The frequency and severity can vary significantly between
                        individuals. Consult your healthcare provider if you experience any concerning symptoms.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Common Side Effects</h4>
                    <div className="space-y-1">
                      {pill.sideEffects.map((effect) => (
                        <div key={effect} className="text-sm bg-red-50 text-red-700 px-2 py-1 rounded">
                          {effect}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Availability Details */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Availability</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {pill.availability.map((state) => (
                    <div key={state} className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <MapPin className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium">{state}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
