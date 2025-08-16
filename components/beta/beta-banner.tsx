"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, MessageSquare, AlertCircle } from "lucide-react"

export default function BetaBanner() {
  const [showBanner, setShowBanner] = useState(true)
  const [showFeedback, setShowFeedback] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem("betaBannerDismissed")
    if (dismissed) {
      setShowBanner(false)
    }
  }, [])

  const dismissBanner = () => {
    setShowBanner(false)
    localStorage.setItem("betaBannerDismissed", "true")
  }

  if (!showBanner) return null

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Badge className="bg-white text-purple-600 font-semibold">BETA</Badge>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium">
                You're using the beta version of Whatpill? AU. Help us improve by sharing your feedback!
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFeedback(true)}
              className="text-purple-600 border-white hover:bg-white"
            >
              <MessageSquare className="w-4 h-4 mr-1" />
              Give Feedback
            </Button>
            <Button variant="ghost" size="sm" onClick={dismissBanner} className="text-white hover:bg-white/20">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Beta Feedback</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowFeedback(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <p className="text-sm text-gray-600">
                  Help us improve Whatpill? AU by sharing your thoughts on this beta version.
                </p>
                <div className="space-y-3">
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() =>
                      window.open("mailto:feedback@whatpill.com.au?subject=Beta%20Feedback%20-%20General", "_blank")
                    }
                  >
                    📝 General Feedback
                  </Button>
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() =>
                      window.open(
                        "mailto:feedback@whatpill.com.au?subject=Beta%20Feedback%20-%20Bug%20Report",
                        "_blank",
                      )
                    }
                  >
                    🐛 Report a Bug
                  </Button>
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() =>
                      window.open(
                        "mailto:feedback@whatpill.com.au?subject=Beta%20Feedback%20-%20Feature%20Request",
                        "_blank",
                      )
                    }
                  >
                    💡 Suggest a Feature
                  </Button>
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() =>
                      window.open(
                        "mailto:feedback@whatpill.com.au?subject=Beta%20Feedback%20-%20Data%20Issue",
                        "_blank",
                      )
                    }
                  >
                    📊 Report Data Issue
                  </Button>
                </div>
                <p className="text-xs text-gray-500">
                  Your feedback helps us build a better service for everyone. Thank you for participating in our beta!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
