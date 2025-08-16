export interface ContraceptivePill {
  id: string
  name: string
  brand: string
  type: string
  price: number
  priceUnit: string
  availability: string[]
  rating: number
  reviewCount: number
  sideEffects: string[]
  activeIngredients: string
  description: string
  prescriptionRequired: boolean
  effectiveness: string
  artgNumber: string
  pbsCode: string
  tgaApproved: boolean
  lastUpdated: string
  dataSource: string
}

export interface UserReview {
  id: string
  pillId: string
  userName: string
  rating: number
  review: string
  date: string
  helpful: number
  verified: boolean
  moderationStatus: string
}

export interface User {
  id: string
  name: string
  email: string
  joinDate: string
}
