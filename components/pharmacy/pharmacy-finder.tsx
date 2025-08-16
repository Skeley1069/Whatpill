"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, MapPin, Phone, Clock, Navigation, Star, Search } from "lucide-react"

interface PharmacyFinderProps {
  isOpen: boolean
  onClose: () => void
  selectedPill?: string
}

interface Pharmacy {
  id: string
  name: string
  address: string
  suburb: string
  state: string
  postcode: string
  phone: string
  hours: {
    weekdays: string
    saturday: string
    sunday: string
  }
  services: string[]
  rating: number
  reviewCount: number
  distance: number
  hasStock?: boolean
  price?: number
  lastUpdated: string
  chain: string
}

// Expanded Australian pharmacy data
const mockPharmacies: Pharmacy[] = [
  // NSW PHARMACIES
  {
    id: "1",
    name: "Chemist Warehouse Sydney CBD",
    address: "123 George Street",
    suburb: "Sydney",
    state: "NSW",
    postcode: "2000",
    phone: "(02) 9234 5678",
    hours: {
      weekdays: "8:00 AM - 9:00 PM",
      saturday: "8:00 AM - 9:00 PM",
      sunday: "9:00 AM - 7:00 PM",
    },
    services: ["Prescription", "Consultation", "Health Check", "Vaccination"],
    rating: 4.2,
    reviewCount: 156,
    distance: 0.5,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-15",
    chain: "Chemist Warehouse",
  },
  {
    id: "2",
    name: "Priceline Pharmacy Bondi",
    address: "456 Bondi Road",
    suburb: "Bondi",
    state: "NSW",
    postcode: "2026",
    phone: "(02) 9365 4321",
    hours: {
      weekdays: "8:30 AM - 8:00 PM",
      saturday: "8:30 AM - 6:00 PM",
      sunday: "9:00 AM - 6:00 PM",
    },
    services: ["Prescription", "Beauty", "Health Check"],
    rating: 4.0,
    reviewCount: 89,
    distance: 2.3,
    hasStock: true,
    price: 16.5,
    lastUpdated: "2024-01-14",
    chain: "Priceline",
  },
  {
    id: "3",
    name: "Terry White Chemmart Parramatta",
    address: "789 Church Street",
    suburb: "Parramatta",
    state: "NSW",
    postcode: "2150",
    phone: "(02) 9633 7890",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "8:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Consultation", "Webster Packing", "Blood Pressure Check"],
    rating: 4.5,
    reviewCount: 234,
    distance: 5.7,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Terry White Chemmart",
  },
  {
    id: "4",
    name: "Blooms The Chemist Chatswood",
    address: "123 Victoria Avenue",
    suburb: "Chatswood",
    state: "NSW",
    postcode: "2067",
    phone: "(02) 9412 3456",
    hours: {
      weekdays: "8:00 AM - 8:00 PM",
      saturday: "9:00 AM - 6:00 PM",
      sunday: "10:00 AM - 5:00 PM",
    },
    services: ["Prescription", "Vaccination", "Diabetes Care", "Blood Pressure"],
    rating: 4.3,
    reviewCount: 112,
    distance: 3.8,
    hasStock: true,
    price: 16.25,
    lastUpdated: "2024-01-16",
    chain: "Blooms The Chemist",
  },
  {
    id: "5",
    name: "Cincotta Discount Chemist Newtown",
    address: "456 King Street",
    suburb: "Newtown",
    state: "NSW",
    postcode: "2042",
    phone: "(02) 9519 8765",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Discount Medications", "Health Advice"],
    rating: 4.1,
    reviewCount: 87,
    distance: 4.2,
    hasStock: true,
    price: 14.99,
    lastUpdated: "2024-01-17",
    chain: "Cincotta Discount Chemist",
  },

  // VICTORIA PHARMACIES
  {
    id: "6",
    name: "Amcal Pharmacy Melbourne Central",
    address: "300 Lonsdale Street",
    suburb: "Melbourne",
    state: "VIC",
    postcode: "3000",
    phone: "(03) 9663 2345",
    hours: {
      weekdays: "7:30 AM - 9:00 PM",
      saturday: "8:00 AM - 8:00 PM",
      sunday: "9:00 AM - 7:00 PM",
    },
    services: ["Prescription", "Travel Medicine", "Flu Vaccination", "Health Check"],
    rating: 4.3,
    reviewCount: 178,
    distance: 1.2,
    hasStock: true,
    price: 15.75,
    lastUpdated: "2024-01-15",
    chain: "Amcal",
  },
  {
    id: "7",
    name: "Chemist Warehouse South Yarra",
    address: "567 Chapel Street",
    suburb: "South Yarra",
    state: "VIC",
    postcode: "3141",
    phone: "(03) 9827 6543",
    hours: {
      weekdays: "8:00 AM - 9:00 PM",
      saturday: "8:00 AM - 8:00 PM",
      sunday: "9:00 AM - 7:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Health Foods"],
    rating: 4.0,
    reviewCount: 203,
    distance: 2.8,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-14",
    chain: "Chemist Warehouse",
  },
  {
    id: "8",
    name: "Priceline Pharmacy Brunswick",
    address: "789 Sydney Road",
    suburb: "Brunswick",
    state: "VIC",
    postcode: "3056",
    phone: "(03) 9387 1234",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Beauty", "Skincare Consultation", "Makeup"],
    rating: 4.2,
    reviewCount: 145,
    distance: 3.5,
    hasStock: true,
    price: 16.5,
    lastUpdated: "2024-01-16",
    chain: "Priceline",
  },
  {
    id: "9",
    name: "Terry White Chemmart St Kilda",
    address: "123 Acland Street",
    suburb: "St Kilda",
    state: "VIC",
    postcode: "3182",
    phone: "(03) 9534 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.4,
    reviewCount: 132,
    distance: 4.1,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Terry White Chemmart",
  },
  {
    id: "10",
    name: "Discount Drug Stores Footscray",
    address: "456 Barkly Street",
    suburb: "Footscray",
    state: "VIC",
    postcode: "3011",
    phone: "(03) 9689 8765",
    hours: {
      weekdays: "8:30 AM - 6:30 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 3:00 PM",
    },
    services: ["Prescription", "Discount Medications", "Health Advice"],
    rating: 3.9,
    reviewCount: 98,
    distance: 5.3,
    hasStock: true,
    price: 14.75,
    lastUpdated: "2024-01-17",
    chain: "Discount Drug Stores",
  },

  // QUEENSLAND PHARMACIES
  {
    id: "11",
    name: "Guardian Pharmacy Brisbane",
    address: "567 Queen Street",
    suburb: "Brisbane",
    state: "QLD",
    postcode: "4000",
    phone: "(07) 3221 6789",
    hours: {
      weekdays: "8:00 AM - 8:00 PM",
      saturday: "8:00 AM - 6:00 PM",
      sunday: "9:00 AM - 5:00 PM",
    },
    services: ["Prescription", "Consultation", "Diabetes Care", "Sleep Apnea"],
    rating: 4.1,
    reviewCount: 92,
    distance: 0.8,
    hasStock: true,
    price: 16.25,
    lastUpdated: "2024-01-14",
    chain: "Guardian",
  },
  {
    id: "12",
    name: "Chemist Warehouse Gold Coast",
    address: "123 Cavill Avenue",
    suburb: "Surfers Paradise",
    state: "QLD",
    postcode: "4217",
    phone: "(07) 5538 7654",
    hours: {
      weekdays: "8:00 AM - 9:00 PM",
      saturday: "8:00 AM - 9:00 PM",
      sunday: "9:00 AM - 8:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Sunscreen"],
    rating: 4.0,
    reviewCount: 187,
    distance: 1.5,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-15",
    chain: "Chemist Warehouse",
  },
  {
    id: "13",
    name: "Terry White Chemmart Toowoomba",
    address: "456 Ruthven Street",
    suburb: "Toowoomba",
    state: "QLD",
    postcode: "4350",
    phone: "(07) 4632 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "8:30 AM - 5:00 PM",
      sunday: "9:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.4,
    reviewCount: 124,
    distance: 2.3,
    hasStock: true,
    price: 16.75,
    lastUpdated: "2024-01-16",
    chain: "Terry White Chemmart",
  },
  {
    id: "14",
    name: "Priceline Pharmacy Cairns",
    address: "789 Shields Street",
    suburb: "Cairns",
    state: "QLD",
    postcode: "4870",
    phone: "(07) 4051 9876",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Beauty", "Skincare Consultation", "Travel Medicine"],
    rating: 4.2,
    reviewCount: 108,
    distance: 3.7,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Priceline",
  },
  {
    id: "15",
    name: "Blooms The Chemist Townsville",
    address: "123 Flinders Street",
    suburb: "Townsville",
    state: "QLD",
    postcode: "4810",
    phone: "(07) 4721 3456",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Vaccination", "Diabetes Care", "Blood Pressure"],
    rating: 4.3,
    reviewCount: 95,
    distance: 4.2,
    hasStock: true,
    price: 16.5,
    lastUpdated: "2024-01-17",
    chain: "Blooms The Chemist",
  },

  // WESTERN AUSTRALIA PHARMACIES
  {
    id: "16",
    name: "Blooms The Chemist Perth",
    address: "890 Hay Street",
    suburb: "Perth",
    state: "WA",
    postcode: "6000",
    phone: "(08) 9321 4567",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "8:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Natural Health", "Skin Care", "Weight Management"],
    rating: 3.9,
    reviewCount: 67,
    distance: 3.4,
    hasStock: true,
    price: 17.0,
    lastUpdated: "2024-01-12",
    chain: "Blooms The Chemist",
  },
  {
    id: "17",
    name: "Chemist Warehouse Fremantle",
    address: "123 South Terrace",
    suburb: "Fremantle",
    state: "WA",
    postcode: "6160",
    phone: "(08) 9335 7654",
    hours: {
      weekdays: "8:00 AM - 8:00 PM",
      saturday: "8:00 AM - 7:00 PM",
      sunday: "9:00 AM - 6:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Health Foods"],
    rating: 4.1,
    reviewCount: 143,
    distance: 2.8,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-15",
    chain: "Chemist Warehouse",
  },
  {
    id: "18",
    name: "Priceline Pharmacy Joondalup",
    address: "456 Joondalup Drive",
    suburb: "Joondalup",
    state: "WA",
    postcode: "6027",
    phone: "(08) 9300 1234",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Beauty", "Skincare Consultation", "Makeup"],
    rating: 4.2,
    reviewCount: 118,
    distance: 3.9,
    hasStock: true,
    price: 16.5,
    lastUpdated: "2024-01-16",
    chain: "Priceline",
  },
  {
    id: "19",
    name: "Terry White Chemmart Bunbury",
    address: "789 Victoria Street",
    suburb: "Bunbury",
    state: "WA",
    postcode: "6230",
    phone: "(08) 9721 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.3,
    reviewCount: 87,
    distance: 4.5,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Terry White Chemmart",
  },
  {
    id: "20",
    name: "Pharmacy 777 Rockingham",
    address: "123 Read Street",
    suburb: "Rockingham",
    state: "WA",
    postcode: "6168",
    phone: "(08) 9592 8765",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Compounding", "Sleep Apnea", "Wound Care"],
    rating: 4.4,
    reviewCount: 102,
    distance: 5.1,
    hasStock: true,
    price: 16.75,
    lastUpdated: "2024-01-17",
    chain: "Pharmacy 777",
  },

  // SOUTH AUSTRALIA PHARMACIES
  {
    id: "21",
    name: "Discount Drug Stores Adelaide",
    address: "234 Rundle Mall",
    suburb: "Adelaide",
    state: "SA",
    postcode: "5000",
    phone: "(08) 8223 3456",
    hours: {
      weekdays: "8:30 AM - 6:00 PM",
      saturday: "8:30 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Health Check", "Vaccination"],
    rating: 4.0,
    reviewCount: 45,
    distance: 1.9,
    hasStock: false,
    lastUpdated: "2024-01-11",
    chain: "Discount Drug Stores",
  },
  {
    id: "22",
    name: "Chemist Warehouse Glenelg",
    address: "456 Jetty Road",
    suburb: "Glenelg",
    state: "SA",
    postcode: "5045",
    phone: "(08) 8294 7654",
    hours: {
      weekdays: "8:00 AM - 8:00 PM",
      saturday: "8:00 AM - 7:00 PM",
      sunday: "9:00 AM - 6:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Sunscreen"],
    rating: 4.1,
    reviewCount: 132,
    distance: 2.6,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-15",
    chain: "Chemist Warehouse",
  },
  {
    id: "23",
    name: "Terry White Chemmart Mount Gambier",
    address: "789 Commercial Street",
    suburb: "Mount Gambier",
    state: "SA",
    postcode: "5290",
    phone: "(08) 8725 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.4,
    reviewCount: 76,
    distance: 3.8,
    hasStock: true,
    price: 16.75,
    lastUpdated: "2024-01-16",
    chain: "Terry White Chemmart",
  },
  {
    id: "24",
    name: "National Pharmacies Norwood",
    address: "123 The Parade",
    suburb: "Norwood",
    state: "SA",
    postcode: "5067",
    phone: "(08) 8331 9876",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Optical", "Hearing", "Health Checks"],
    rating: 4.3,
    reviewCount: 98,
    distance: 4.2,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "National Pharmacies",
  },
  {
    id: "25",
    name: "Priceline Pharmacy Port Adelaide",
    address: "456 St Vincent Street",
    suburb: "Port Adelaide",
    state: "SA",
    postcode: "5015",
    phone: "(08) 8447 3456",
    hours: {
      weekdays: "8:30 AM - 6:30 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 3:00 PM",
    },
    services: ["Prescription", "Beauty", "Skincare Consultation", "Makeup"],
    rating: 4.0,
    reviewCount: 87,
    distance: 5.3,
    hasStock: true,
    price: 16.5,
    lastUpdated: "2024-01-17",
    chain: "Priceline",
  },

  // TASMANIA PHARMACIES
  {
    id: "26",
    name: "Priceline Pharmacy Hobart",
    address: "123 Elizabeth Street",
    suburb: "Hobart",
    state: "TAS",
    postcode: "7000",
    phone: "(03) 6234 5678",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Beauty", "Skincare Consultation", "Makeup"],
    rating: 4.2,
    reviewCount: 76,
    distance: 1.5,
    hasStock: true,
    price: 16.5,
    lastUpdated: "2024-01-15",
    chain: "Priceline",
  },
  {
    id: "27",
    name: "Chemist Warehouse Launceston",
    address: "456 Brisbane Street",
    suburb: "Launceston",
    state: "TAS",
    postcode: "7250",
    phone: "(03) 6331 7654",
    hours: {
      weekdays: "8:00 AM - 8:00 PM",
      saturday: "8:00 AM - 7:00 PM",
      sunday: "9:00 AM - 6:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Health Foods"],
    rating: 4.0,
    reviewCount: 98,
    distance: 2.3,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-16",
    chain: "Chemist Warehouse",
  },
  {
    id: "28",
    name: "Terry White Chemmart Devonport",
    address: "789 Rooke Street",
    suburb: "Devonport",
    state: "TAS",
    postcode: "7310",
    phone: "(03) 6424 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.3,
    reviewCount: 65,
    distance: 3.1,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Terry White Chemmart",
  },
  {
    id: "29",
    name: "Amcal Pharmacy Burnie",
    address: "123 Wilson Street",
    suburb: "Burnie",
    state: "TAS",
    postcode: "7320",
    phone: "(03) 6431 9876",
    hours: {
      weekdays: "8:30 AM - 6:30 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 3:00 PM",
    },
    services: ["Prescription", "Health Check", "Vaccination", "Diabetes Care"],
    rating: 4.1,
    reviewCount: 54,
    distance: 4.2,
    hasStock: true,
    price: 16.25,
    lastUpdated: "2024-01-17",
    chain: "Amcal",
  },

  // ACT PHARMACIES
  {
    id: "30",
    name: "Capital Chemist Canberra",
    address: "345 Northbourne Avenue",
    suburb: "Canberra",
    state: "ACT",
    postcode: "2601",
    phone: "(02) 6248 7890",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "8:00 AM - 5:00 PM",
      sunday: "9:00 AM - 5:00 PM",
    },
    services: ["Prescription", "Consultation", "Travel Health", "Compounding"],
    rating: 4.4,
    reviewCount: 123,
    distance: 2.1,
    hasStock: true,
    price: 15.5,
    lastUpdated: "2024-01-15",
    chain: "Capital Chemist",
  },
  {
    id: "31",
    name: "Chemist Warehouse Belconnen",
    address: "123 Benjamin Way",
    suburb: "Belconnen",
    state: "ACT",
    postcode: "2617",
    phone: "(02) 6251 7654",
    hours: {
      weekdays: "8:00 AM - 9:00 PM",
      saturday: "8:00 AM - 8:00 PM",
      sunday: "9:00 AM - 7:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Health Foods"],
    rating: 4.0,
    reviewCount: 145,
    distance: 2.8,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-16",
    chain: "Chemist Warehouse",
  },
  {
    id: "32",
    name: "Priceline Pharmacy Woden",
    address: "456 Corinna Street",
    suburb: "Woden",
    state: "ACT",
    postcode: "2606",
    phone: "(02) 6282 1234",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Beauty", "Skincare Consultation", "Makeup"],
    rating: 4.2,
    reviewCount: 87,
    distance: 3.5,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Priceline",
  },
  {
    id: "33",
    name: "Terry White Chemmart Gungahlin",
    address: "789 Hibberson Street",
    suburb: "Gungahlin",
    state: "ACT",
    postcode: "2912",
    phone: "(02) 6242 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.3,
    reviewCount: 76,
    distance: 4.2,
    hasStock: true,
    price: 16.75,
    lastUpdated: "2024-01-17",
    chain: "Terry White Chemmart",
  },

  // NT PHARMACIES
  {
    id: "34",
    name: "Chemist Warehouse Darwin",
    address: "123 Mitchell Street",
    suburb: "Darwin",
    state: "NT",
    postcode: "0800",
    phone: "(08) 8941 7654",
    hours: {
      weekdays: "8:00 AM - 8:00 PM",
      saturday: "8:00 AM - 7:00 PM",
      sunday: "9:00 AM - 6:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Sunscreen"],
    rating: 4.0,
    reviewCount: 87,
    distance: 1.5,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-15",
    chain: "Chemist Warehouse",
  },
  {
    id: "35",
    name: "Terry White Chemmart Alice Springs",
    address: "456 Todd Street",
    suburb: "Alice Springs",
    state: "NT",
    postcode: "0870",
    phone: "(08) 8952 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.3,
    reviewCount: 65,
    distance: 2.3,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Terry White Chemmart",
  },
  {
    id: "36",
    name: "Priceline Pharmacy Casuarina",
    address: "789 Trower Road",
    suburb: "Casuarina",
    state: "NT",
    postcode: "0810",
    phone: "(08) 8927 1234",
    hours: {
      weekdays: "8:30 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Beauty", "Skincare Consultation", "Makeup"],
    rating: 4.1,
    reviewCount: 54,
    distance: 3.7,
    hasStock: true,
    price: 16.5,
    lastUpdated: "2024-01-16",
    chain: "Priceline",
  },
  {
    id: "37",
    name: "LiveLife Pharmacy Palmerston",
    address: "123 Temple Terrace",
    suburb: "Palmerston",
    state: "NT",
    postcode: "0830",
    phone: "(08) 8932 9876",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Vaccination", "Diabetes Care", "Blood Pressure"],
    rating: 4.2,
    reviewCount: 43,
    distance: 4.5,
    hasStock: true,
    price: 16.25,
    lastUpdated: "2024-01-17",
    chain: "LiveLife Pharmacy",
  },

  // REGIONAL PHARMACIES
  {
    id: "38",
    name: "Wizard Pharmacy Broome",
    address: "123 Carnarvon Street",
    suburb: "Broome",
    state: "WA",
    postcode: "6725",
    phone: "(08) 9192 3456",
    hours: {
      weekdays: "8:00 AM - 6:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 3:00 PM",
    },
    services: ["Prescription", "Travel Medicine", "Sunscreen", "First Aid"],
    rating: 4.3,
    reviewCount: 56,
    distance: 2.1,
    hasStock: true,
    price: 17.25,
    lastUpdated: "2024-01-15",
    chain: "Wizard Pharmacy",
  },
  {
    id: "39",
    name: "Chemist Warehouse Dubbo",
    address: "456 Macquarie Street",
    suburb: "Dubbo",
    state: "NSW",
    postcode: "2830",
    phone: "(02) 6882 7654",
    hours: {
      weekdays: "8:00 AM - 8:00 PM",
      saturday: "8:00 AM - 7:00 PM",
      sunday: "9:00 AM - 6:00 PM",
    },
    services: ["Prescription", "Beauty", "Fragrance", "Health Foods"],
    rating: 4.0,
    reviewCount: 78,
    distance: 2.8,
    hasStock: true,
    price: 15.99,
    lastUpdated: "2024-01-16",
    chain: "Chemist Warehouse",
  },
  {
    id: "40",
    name: "Terry White Chemmart Ballarat",
    address: "789 Sturt Street",
    suburb: "Ballarat",
    state: "VIC",
    postcode: "3350",
    phone: "(03) 5331 5678",
    hours: {
      weekdays: "8:00 AM - 7:00 PM",
      saturday: "9:00 AM - 5:00 PM",
      sunday: "10:00 AM - 4:00 PM",
    },
    services: ["Prescription", "Medication Review", "Diabetes Care", "Blood Pressure"],
    rating: 4.4,
    reviewCount: 67,
    distance: 3.2,
    hasStock: false,
    lastUpdated: "2024-01-13",
    chain: "Terry White Chemmart",
  },
]

export default function PharmacyFinder({ isOpen, onClose, selectedPill }: PharmacyFinderProps) {
  const [searchLocation, setSearchLocation] = useState("")
  const [selectedState, setSelectedState] = useState("all")
  const [sortBy, setSortBy] = useState("distance")
  const [showStockOnly, setShowStockOnly] = useState(false)
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>(mockPharmacies)
  const [isLoading, setIsLoading] = useState(false)

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  const filteredPharmacies = pharmacies
    .filter((pharmacy) => {
      const matchesLocation =
        !searchLocation ||
        pharmacy.suburb.toLowerCase().includes(searchLocation.toLowerCase()) ||
        pharmacy.address.toLowerCase().includes(searchLocation.toLowerCase()) ||
        pharmacy.postcode.includes(searchLocation) ||
        pharmacy.state.toLowerCase().includes(searchLocation.toLowerCase())

      const matchesState = selectedState === "all" || pharmacy.state === selectedState
      const matchesStock = !showStockOnly || pharmacy.hasStock

      return matchesLocation && matchesState && matchesStock
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "distance":
          return a.distance - b.distance
        case "rating":
          return b.rating - a.rating
        case "price":
          return (a.price || 999) - (b.price || 999)
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const getDirections = (pharmacy: Pharmacy) => {
    const address = `${pharmacy.address}, ${pharmacy.suburb}, ${pharmacy.state} ${pharmacy.postcode}`
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
    window.open(url, "_blank")
  }

  const callPharmacy = (phone: string) => {
    window.location.href = `tel:${phone}`
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-hidden bg-white">
        <CardHeader className="border-b bg-gradient-to-r from-green-50 to-blue-50">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-green-600" />
                Pharmacy Finder
              </CardTitle>
              <p className="text-gray-600 mt-1">
                Find pharmacies near you {selectedPill && "that stock your selected medication"}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Search and Filter Controls */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Enter suburb, postcode, or state"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger>
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                <SelectItem value="NSW">NSW</SelectItem>
                <SelectItem value="VIC">VIC</SelectItem>
                <SelectItem value="QLD">QLD</SelectItem>
                <SelectItem value="WA">WA</SelectItem>
                <SelectItem value="SA">SA</SelectItem>
                <SelectItem value="TAS">TAS</SelectItem>
                <SelectItem value="ACT">ACT</SelectItem>
                <SelectItem value="NT">NT</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="distance">Nearest First</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price">Lowest Price</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="stock-only"
                checked={showStockOnly}
                onChange={(e) => setShowStockOnly(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="stock-only" className="text-sm">
                In stock only
              </label>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mb-4">
            <p className="text-gray-600">
              Found <span className="font-semibold">{filteredPharmacies.length}</span> pharmacies
              {searchLocation && (
                <span>
                  {" "}
                  near "<span className="font-semibold">{searchLocation}</span>"
                </span>
              )}
            </p>
          </div>

          {/* Pharmacy List */}
          <div className="space-y-4 max-h-[calc(90vh-300px)] overflow-y-auto">
            {filteredPharmacies.map((pharmacy) => (
              <Card key={pharmacy.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">{pharmacy.name}</h3>
                          <p className="text-gray-600">{pharmacy.chain}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {pharmacy.hasStock ? (
                            <Badge className="bg-green-100 text-green-800">✓ In Stock</Badge>
                          ) : (
                            <Badge variant="outline" className="text-gray-600">
                              Call to Check
                            </Badge>
                          )}
                          {pharmacy.price && (
                            <Badge variant="outline" className="text-green-600 font-semibold">
                              ${pharmacy.price}
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-gray-600 mb-2">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">
                              {pharmacy.address}, {pharmacy.suburb}, {pharmacy.state} {pharmacy.postcode}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-gray-600 mb-2">
                            <Phone className="w-4 h-4" />
                            <span className="text-sm">{pharmacy.phone}</span>
                          </div>

                          <div className="flex items-center gap-2 text-gray-600 mb-2">
                            <Navigation className="w-4 h-4" />
                            <span className="text-sm">{pharmacy.distance} km away</span>
                          </div>

                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">{renderStars(pharmacy.rating)}</div>
                            <span className="text-sm text-gray-600">
                              {pharmacy.rating} ({pharmacy.reviewCount} reviews)
                            </span>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-gray-600 mb-2">
                            <Clock className="w-4 h-4" />
                            <div className="text-sm">
                              <div>Mon-Fri: {pharmacy.hours.weekdays}</div>
                              <div>Sat: {pharmacy.hours.saturday}</div>
                              <div>Sun: {pharmacy.hours.sunday}</div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mt-2">
                            {pharmacy.services.map((service) => (
                              <Badge key={service} variant="outline" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button size="sm" onClick={() => getDirections(pharmacy)} className="flex items-center gap-1">
                          <Navigation className="w-4 h-4" />
                          Directions
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => callPharmacy(pharmacy.phone)}
                          className="flex items-center gap-1"
                        >
                          <Phone className="w-4 h-4" />
                          Call
                        </Button>
                        {!pharmacy.hasStock && (
                          <Button size="sm" variant="outline">
                            Check Availability
                          </Button>
                        )}
                      </div>

                      <div className="text-xs text-gray-500 mt-2">
                        Stock information last updated: {new Date(pharmacy.lastUpdated).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPharmacies.length === 0 && (
            <div className="text-center py-8">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No pharmacies found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search location or filters to find pharmacies near you.
              </p>
              <Button
                onClick={() => {
                  setSearchLocation("")
                  setSelectedState("all")
                  setShowStockOnly(false)
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </CardContent>

        {/* Disclaimer */}
        <div className="border-t bg-blue-50 p-4">
          <p className="text-xs text-blue-800">
            <strong>Pharmacy Information:</strong> Stock availability and prices are indicative only and may vary.
            Contact the pharmacy directly to confirm availability and current pricing. This service is not affiliated
            with any pharmacy chain.
          </p>
        </div>
      </Card>
    </div>
  )
}
