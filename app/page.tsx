import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, MapPin, Star, Clock, Shield } from "lucide-react"
import { pills } from "@/lib/data/pills"
import { getSession } from "@/lib/auth"
import { ClientWrapper } from "@/components/client-wrapper"

export default async function HomePage() {
  const user = await getSession()

  const combinedPills = pills.filter((pill) => pill.type === "combined")
  const miniPills = pills.filter((pill) => pill.type === "mini")
  const emergencyPills = pills.filter((pill) => pill.type === "emergency")

  const averagePrice = pills.reduce((sum, pill) => sum + pill.price, 0) / pills.length
  const topRatedPills = pills.filter((pill) => pill.rating >= 4.0).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">W</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Whatpill? AU
                </h1>
              </div>
            </div>

            <ClientWrapper user={user}>
              <nav className="hidden md:flex items-center space-x-6">
                <a href="#compare" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Compare
                </a>
                <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">
                  About
                </a>
                <a href="#help" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Help
                </a>
              </nav>
            </ClientWrapper>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Your Perfect
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent block">
              Contraceptive Pill
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Compare 40+ contraceptive pills available in Australia. Get detailed information about effectiveness, side
            effects, prices, and availability across all states.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search by pill name, brand, or active ingredient..."
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <Button
                size="lg"
                className="h-12 px-8 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
              >
                Search
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900">{pills.length}</div>
              <div className="text-sm text-gray-600">Pills Available</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900">${averagePrice.toFixed(0)}</div>
              <div className="text-sm text-gray-600">Average Price</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900">{topRatedPills}</div>
              <div className="text-sm text-gray-600">Top Rated</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900">8</div>
              <div className="text-sm text-gray-600">States Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Pill Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="combined">Combined Pills</SelectItem>
                <SelectItem value="mini">Mini Pills</SelectItem>
                <SelectItem value="emergency">Emergency Pills</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="under-20">Under $20</SelectItem>
                <SelectItem value="20-30">$20 - $30</SelectItem>
                <SelectItem value="over-30">Over $30</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="State" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                <SelectItem value="nsw">NSW</SelectItem>
                <SelectItem value="vic">VIC</SelectItem>
                <SelectItem value="qld">QLD</SelectItem>
                <SelectItem value="wa">WA</SelectItem>
                <SelectItem value="sa">SA</SelectItem>
                <SelectItem value="tas">TAS</SelectItem>
                <SelectItem value="act">ACT</SelectItem>
                <SelectItem value="nt">NT</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              More Filters
            </Button>
          </div>
        </div>
      </section>

      {/* Pills Grid */}
      <section id="compare" className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Compare Contraceptive Pills</h3>

          {/* Combined Pills */}
          <div className="mb-12">
            <h4 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              Combined Pills ({combinedPills.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {combinedPills.slice(0, 6).map((pill) => (
                <Card key={pill.id} className="hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{pill.name}</CardTitle>
                        <CardDescription>{pill.brand}</CardDescription>
                      </div>
                      <Badge variant="secondary">${pill.price}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{pill.rating}</span>
                        <span className="text-sm text-gray-500">({pill.reviewCount} reviews)</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{pill.effectiveness}% effective</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{pill.availability.length} states</span>
                      </div>

                      <p className="text-sm text-gray-600 line-clamp-2">{pill.description}</p>

                      <div className="flex gap-2 pt-2">
                        <Button size="sm" className="flex-1">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          Compare
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {combinedPills.length > 6 && (
              <div className="text-center mt-6">
                <Button variant="outline">View All Combined Pills ({combinedPills.length})</Button>
              </div>
            )}
          </div>

          {/* Mini Pills */}
          <div className="mb-12">
            <h4 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              Mini Pills ({miniPills.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {miniPills.map((pill) => (
                <Card key={pill.id} className="hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{pill.name}</CardTitle>
                        <CardDescription>{pill.brand}</CardDescription>
                      </div>
                      <Badge variant="secondary">${pill.price}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{pill.rating}</span>
                        <span className="text-sm text-gray-500">({pill.reviewCount} reviews)</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{pill.effectiveness}% effective</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{pill.availability.length} states</span>
                      </div>

                      <p className="text-sm text-gray-600 line-clamp-2">{pill.description}</p>

                      <div className="flex gap-2 pt-2">
                        <Button size="sm" className="flex-1">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          Compare
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Emergency Pills */}
          <div className="mb-12">
            <h4 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              Emergency Pills ({emergencyPills.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {emergencyPills.map((pill) => (
                <Card key={pill.id} className="hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{pill.name}</CardTitle>
                        <CardDescription>{pill.brand}</CardDescription>
                      </div>
                      <Badge variant="secondary">${pill.price}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{pill.rating}</span>
                        <span className="text-sm text-gray-500">({pill.reviewCount} reviews)</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{pill.effectiveness}% effective</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-orange-500" />
                        <span className="text-sm">
                          {pill.prescriptionRequired ? "Prescription required" : "Over the counter"}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 line-clamp-2">{pill.description}</p>

                      <div className="flex gap-2 pt-2">
                        <Button size="sm" className="flex-1">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          Compare
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-16 px-4 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Coming Soon!</h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We're building Australia's most comprehensive contraceptive pill comparison platform.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-md mx-auto">
            <h4 className="font-semibold text-blue-800 mb-2">Beta Version</h4>
            <p className="text-blue-700 text-sm">
              This is a preview of our upcoming platform. Full functionality coming soon!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <h4 className="text-xl font-bold">Whatpill? AU</h4>
          </div>
          <p className="text-gray-400 mb-4">Australia's contraceptive pill comparison platform.</p>
          <p className="text-gray-500 text-sm">&copy; 2024 Whatpill? AU. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
