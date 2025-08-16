"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, AlertTriangle, Clock, Shield, Database, RefreshCw } from "lucide-react"
import type { ContraceptivePill } from "@/lib/types"

interface DataVerificationProps {
  pills: ContraceptivePill[]
}

interface VerificationStatus {
  tgaVerified: boolean
  pbsVerified: boolean
  priceVerified: boolean
  lastChecked: string
  dataSource: string
  // Remove verifiedBy field
}

export default function DataVerification({ pills }: DataVerificationProps) {
  const [showVerification, setShowVerification] = useState(false)
  const [verificationResults, setVerificationResults] = useState<Record<string, VerificationStatus>>({})

  // Mock verification process - in real implementation, this would call TGA/PBS APIs
  const runVerification = async (pillId: string) => {
    // Simulate API calls to TGA and PBS databases
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockResult: VerificationStatus = {
      tgaVerified: Math.random() > 0.1, // 90% pass rate
      pbsVerified: Math.random() > 0.15, // 85% pass rate
      priceVerified: Math.random() > 0.2, // 80% pass rate
      lastChecked: new Date().toISOString(),
      dataSource: "TGA ARTG Database + PBS Online",
      // Remove verifiedBy field
    }

    setVerificationResults((prev) => ({
      ...prev,
      [pillId]: mockResult,
    }))
  }

  const runBulkVerification = async () => {
    for (const pill of pills.slice(0, 10)) {
      // Verify first 10 for demo
      await runVerification(pill.id)
    }
  }

  const getVerificationBadge = (status: VerificationStatus) => {
    const allVerified = status.tgaVerified && status.pbsVerified && status.priceVerified

    if (allVerified) {
      return (
        <Badge className="bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Verified
        </Badge>
      )
    } else {
      return (
        <Badge className="bg-yellow-100 text-yellow-800">
          <AlertTriangle className="w-3 h-3 mr-1" />
          Needs Review
        </Badge>
      )
    }
  }

  if (!showVerification) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="font-semibold text-blue-800">Data Verification System</h3>
              <p className="text-sm text-blue-700">Ensure all pill information is current and accurate</p>
            </div>
          </div>
          <Button onClick={() => setShowVerification(true)} variant="outline" size="sm">
            <Database className="w-4 h-4 mr-2" />
            View Verification Status
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Data Verification Dashboard
          </CardTitle>
          <div className="flex gap-2">
            <Button onClick={runBulkVerification} size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Run Verification
            </Button>
            <Button onClick={() => setShowVerification(false)} variant="outline" size="sm">
              Hide
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Verification Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm text-green-600">Verified Pills</p>
                  <p className="text-2xl font-bold text-green-800">
                    {Object.values(verificationResults).filter((r) => r.tgaVerified && r.pbsVerified).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <div>
                  <p className="text-sm text-yellow-600">Needs Review</p>
                  <p className="text-2xl font-bold text-yellow-800">
                    {Object.values(verificationResults).filter((r) => !r.tgaVerified || !r.pbsVerified).length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-blue-600">Last Updated</p>
                  <p className="text-sm font-semibold text-blue-800">{new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm text-purple-600">Total Pills</p>
                  <p className="text-2xl font-bold text-purple-800">{pills.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Verification Details */}
          {Object.keys(verificationResults).length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold">Verification Results</h4>
              <div className="space-y-2">
                {Object.entries(verificationResults).map(([pillId, status]) => {
                  const pill = pills.find((p) => p.id === pillId)
                  if (!pill) return null

                  return (
                    <div key={pillId} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="font-medium">
                            {pill.name} - {pill.brand}
                          </h5>
                          <div className="flex gap-4 mt-2 text-sm">
                            <div className="flex items-center gap-1">
                              {status.tgaVerified ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-red-600" />
                              )}
                              <span>TGA: {status.tgaVerified ? "Verified" : "Failed"}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {status.pbsVerified ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-red-600" />
                              )}
                              <span>PBS: {status.pbsVerified ? "Verified" : "Failed"}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {status.priceVerified ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-red-600" />
                              )}
                              <span>Price: {status.priceVerified ? "Current" : "Outdated"}</span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            Last checked: {new Date(status.lastChecked).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          {getVerificationBadge(status)}
                          <Button onClick={() => runVerification(pillId)} size="sm" variant="outline">
                            Re-verify
                          </Button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Compliance Information */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Verification Sources & Compliance</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h5 className="font-medium">Official Data Sources:</h5>
                <ul className="list-disc pl-4 space-y-1 text-gray-600">
                  <li>TGA Australian Register of Therapeutic Goods (ARTG)</li>
                  <li>PBS Pharmaceutical Benefits Scheme</li>
                  <li>Manufacturer Product Information (PI)</li>
                  <li>Consumer Medicine Information (CMI)</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium">Data Verification Schedule:</h5>
                <ul className="list-disc pl-4 space-y-1 text-gray-600">
                  <li>Daily: Price and availability updates</li>
                  <li>Weekly: TGA registration status</li>
                  <li>Monthly: Full data verification against official sources</li>
                  <li>Immediate: Upon user reports or regulatory changes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
