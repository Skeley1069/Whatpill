"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { X, Filter, RotateCcw, Search } from "lucide-react"

interface AdvancedFiltersProps {
  isOpen: boolean
  onClose: () => void
  onApplyFilters: (filters: FilterOptions) => void
  currentFilters: FilterOptions
}

export interface FilterOptions {
  priceRange: [number, number]
  pillTypes: string[]
  sideEffects: string[]
  ingredients: string[]
  availability: string[]
  effectiveness: string[]
  prescriptionRequired: string | null
  tgaApproved: boolean | null
  brands: string[]
}

const commonSideEffects = [
  "Nausea",
  "Headache",
  "Breast tenderness",
  "Mood changes",
  "Weight gain",
  "Weight loss",
  "Irregular bleeding",
  "Spotting",
  "Acne",
  "Decreased libido",
  "Increased libido",
  "Fatigue",
  "Bloating",
  "Hair changes",
]

const commonIngredients = [
  "Levonorgestrel",
  "Ethinylestradiol",
  "Drospirenone",
  "Desogestrel",
  "Norethisterone",
  "Gestodene",
  "Cyproterone acetate",
  "Ulipristal acetate",
  "Estradiol",
  "Dienogest",
  "Nomegestrol acetate",
]

const australianStates = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"]

const pillBrands = [
  "Bayer",
  "MSD",
  "Pfizer",
  "Gedeon Richter",
  "Organon",
  "Janssen",
  "Apotex",
  "Mylan",
  "Sandoz",
  "Teva",
  "Wyeth",
  "HRA Pharma",
  "Generic Health",
  "Mayne Pharma",
  "Lupin",
  "Aspen",
  "Stada",
  "Alphapharm",
  "Arrow",
  "Viatris",
  "Pharmaniaga",
]

export default function AdvancedFilters({ isOpen, onClose, onApplyFilters, currentFilters }: AdvancedFiltersProps) {
  const [filters, setFilters] = useState<FilterOptions>(currentFilters)

  const handleSideEffectToggle = (sideEffect: string) => {
    setFilters((prev) => ({
      ...prev,
      sideEffects: prev.sideEffects.includes(sideEffect)
        ? prev.sideEffects.filter((se) => se !== sideEffect)
        : [...prev.sideEffects, sideEffect],
    }))
  }

  const handleIngredientToggle = (ingredient: string) => {
    setFilters((prev) => ({
      ...prev,
      ingredients: prev.ingredients.includes(ingredient)
        ? prev.ingredients.filter((ing) => ing !== ingredient)
        : [...prev.ingredients, ingredient],
    }))
  }

  const handleStateToggle = (state: string) => {
    setFilters((prev) => ({
      ...prev,
      availability: prev.availability.includes(state)
        ? prev.availability.filter((s) => s !== state)
        : [...prev.availability, state],
    }))
  }

  const handleBrandToggle = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand) ? prev.brands.filter((b) => b !== brand) : [...prev.brands, brand],
    }))
  }

  const handlePillTypeToggle = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      pillTypes: prev.pillTypes.includes(type) ? prev.pillTypes.filter((t) => t !== type) : [...prev.pillTypes, type],
    }))
  }

  const resetFilters = () => {
    setFilters({
      priceRange: [0, 50],
      pillTypes: [],
      sideEffects: [],
      ingredients: [],
      availability: [],
      effectiveness: [],
      prescriptionRequired: null,
      tgaApproved: null,
      brands: [],
    })
  }

  const applyFilters = () => {
    onApplyFilters(filters)
    onClose()
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 50) count++
    if (filters.pillTypes.length > 0) count++
    if (filters.sideEffects.length > 0) count++
    if (filters.ingredients.length > 0) count++
    if (filters.availability.length > 0) count++
    if (filters.effectiveness.length > 0) count++
    if (filters.prescriptionRequired !== null) count++
    if (filters.tgaApproved !== null) count++
    if (filters.brands.length > 0) count++
    return count
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden bg-white">
        <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <Filter className="w-6 h-6" />
                Advanced Filters
              </CardTitle>
              <p className="text-gray-600 mt-1">
                Refine your search with detailed criteria ({getActiveFilterCount()} active filters)
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="overflow-y-auto max-h-[calc(90vh-200px)] p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Price Range */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Price Range (AUD)</Label>
              <div className="px-3">
                <Slider
                  value={filters.priceRange}
                  onValueChange={(value) => setFilters((prev) => ({ ...prev, priceRange: value as [number, number] }))}
                  max={50}
                  min={0}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>${filters.priceRange[0]}</span>
                  <span>${filters.priceRange[1]}+</span>
                </div>
              </div>
            </div>

            {/* Pill Types */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Pill Types</Label>
              <div className="space-y-2">
                {["Combined Pill", "Mini Pill", "Emergency Pill"].map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={type}
                      checked={filters.pillTypes.includes(type)}
                      onCheckedChange={() => handlePillTypeToggle(type)}
                    />
                    <Label htmlFor={type} className="text-sm">
                      {type}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Effectiveness */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Effectiveness</Label>
              <Select
                value={filters.effectiveness[0] || "any"}
                onValueChange={(value) => setFilters((prev) => ({ ...prev, effectiveness: value ? [value] : [] }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select effectiveness" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any effectiveness</SelectItem>
                  <SelectItem value="99%">99% effective</SelectItem>
                  <SelectItem value="97%">97% effective</SelectItem>
                  <SelectItem value="95%">95% effective</SelectItem>
                  <SelectItem value="85%">85% effective</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Prescription Required */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Prescription Required</Label>
              <Select
                value={filters.prescriptionRequired || "any"}
                onValueChange={(value) => setFilters((prev) => ({ ...prev, prescriptionRequired: value || null }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Any prescription status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any prescription status</SelectItem>
                  <SelectItem value="true">Prescription required</SelectItem>
                  <SelectItem value="false">Over-the-counter</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* TGA Approved */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">TGA Approval</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="tga-approved"
                  checked={filters.tgaApproved === true}
                  onCheckedChange={(checked) => setFilters((prev) => ({ ...prev, tgaApproved: checked ? true : null }))}
                />
                <Label htmlFor="tga-approved" className="text-sm">
                  TGA Approved only
                </Label>
              </div>
            </div>

            {/* Available in States */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Available in States</Label>
              <div className="grid grid-cols-4 gap-2">
                {australianStates.map((state) => (
                  <div key={state} className="flex items-center space-x-2">
                    <Checkbox
                      id={state}
                      checked={filters.availability.includes(state)}
                      onCheckedChange={() => handleStateToggle(state)}
                    />
                    <Label htmlFor={state} className="text-sm">
                      {state}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Effects */}
          <div className="mt-8 space-y-4">
            <Label className="text-base font-semibold">Exclude Pills with These Side Effects</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {commonSideEffects.map((effect) => (
                <div key={effect} className="flex items-center space-x-2">
                  <Checkbox
                    id={effect}
                    checked={filters.sideEffects.includes(effect)}
                    onCheckedChange={() => handleSideEffectToggle(effect)}
                  />
                  <Label htmlFor={effect} className="text-sm">
                    {effect}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Active Ingredients */}
          <div className="mt-8 space-y-4">
            <Label className="text-base font-semibold">Must Contain Ingredients</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {commonIngredients.map((ingredient) => (
                <div key={ingredient} className="flex items-center space-x-2">
                  <Checkbox
                    id={ingredient}
                    checked={filters.ingredients.includes(ingredient)}
                    onCheckedChange={() => handleIngredientToggle(ingredient)}
                  />
                  <Label htmlFor={ingredient} className="text-sm">
                    {ingredient}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div className="mt-8 space-y-4">
            <Label className="text-base font-semibold">Brands</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {pillBrands.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox
                    id={brand}
                    checked={filters.brands.includes(brand)}
                    onCheckedChange={() => handleBrandToggle(brand)}
                  />
                  <Label htmlFor={brand} className="text-sm">
                    {brand}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Active Filters Summary */}
          {getActiveFilterCount() > 0 && (
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Active Filters ({getActiveFilterCount()})</h4>
              <div className="flex flex-wrap gap-2">
                {filters.priceRange[0] > 0 || filters.priceRange[1] < 50 ? (
                  <Badge variant="outline" className="bg-blue-100 text-blue-800">
                    Price: ${filters.priceRange[0]} - ${filters.priceRange[1]}
                  </Badge>
                ) : null}
                {filters.pillTypes.map((type) => (
                  <Badge key={type} variant="outline" className="bg-blue-100 text-blue-800">
                    {type}
                  </Badge>
                ))}
                {filters.sideEffects.slice(0, 3).map((effect) => (
                  <Badge key={effect} variant="outline" className="bg-red-100 text-red-800">
                    Exclude: {effect}
                  </Badge>
                ))}
                {filters.sideEffects.length > 3 && (
                  <Badge variant="outline" className="bg-red-100 text-red-800">
                    +{filters.sideEffects.length - 3} more exclusions
                  </Badge>
                )}
                {filters.brands.slice(0, 3).map((brand) => (
                  <Badge key={brand} variant="outline" className="bg-purple-100 text-purple-800">
                    {brand}
                  </Badge>
                ))}
                {filters.brands.length > 3 && (
                  <Badge variant="outline" className="bg-purple-100 text-purple-800">
                    +{filters.brands.length - 3} more brands
                  </Badge>
                )}
              </div>
            </div>
          )}
        </CardContent>

        <div className="border-t bg-gray-50 p-4 flex justify-between">
          <Button variant="outline" onClick={resetFilters}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset All
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={applyFilters}>
              <Search className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
