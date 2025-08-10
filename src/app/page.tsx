import ProductListings from '@/components/product-listings'
import { products } from '@/lib/products'

export default function Home() {
  return <ProductListings initialProducts={products} />
}
