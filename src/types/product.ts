export type Product = {
  id: string
  name: string
  price: number
  salePrice?: number
  images: string[]
  category: string
  clothType: string
  brand: string
  quality: 'Premium' | 'Standard'
  moodTags: string[]
  sizes: string[]
  colors: { name: string; hex: string }[]
  description: string
  rating: number
  reviewCount: number
  inStock: boolean
}
