export interface Service {
  id: string
  icon: string
  title: string
  description: string
  tags: string[]
}

export interface Testimonial {
  id: string
  industry: string
  rating: number
  text: string
  savings: string
  client: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
}

export interface PricingPlan {
  id: string
  name: string
  subtitle: string
  price: string
  priceNote: string
  features: string[]
  recommended?: boolean
  target: string
}

export interface Industry {
  id: string
  label: string
  issues: string[]
  savings: string
  caseNote: string
}
