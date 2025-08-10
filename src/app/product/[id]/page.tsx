import Image from 'next/image'
import { notFound } from 'next/navigation'
import { products } from '@/lib/products'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ProductDetailsClient from './_components/product-details-client'
import { Star } from 'lucide-react'

interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        <Card className="overflow-hidden">
          <div className="relative aspect-square w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={product['data-ai-hint']}
            />
          </div>
        </Card>
        <div>
          <Card>
            <CardHeader>
              <p className="text-sm font-medium text-muted-foreground">
                {product.category}
              </p>
              <CardTitle className="text-3xl md:text-4xl">
                {product.name}
              </CardTitle>
              <div className="flex items-center gap-1 pt-2">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < product.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                <span className="ml-2 text-muted-foreground">
                  ({product.rating}.0)
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{product.longDescription}</p>
              <ProductDetailsClient product={product} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
