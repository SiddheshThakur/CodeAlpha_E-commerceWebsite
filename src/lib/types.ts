export type Product = {
  id: string
  name: string
  description: string
  longDescription: string
  price: number
  image: string
  'data-ai-hint'?: string
  category: 'Electronics' | 'Apparel' | 'Accessories' | 'Footwear'
  rating: number
}

export type CartItem = {
  id: string
  product: Product
  quantity: number
}
