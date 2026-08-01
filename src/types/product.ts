export type Product = {
  id: string
  name: string
  price: number
  salePrice?: number
  images: string[]
  category: string
  moodTags: string[]
  sizes: string[]
  colors: { name: string; hex: string }[]
  description: string
  rating: number
  reviewCount: number
  inStock: boolean
}
