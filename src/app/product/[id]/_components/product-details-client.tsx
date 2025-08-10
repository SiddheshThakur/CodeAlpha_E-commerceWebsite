"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCart } from '@/hooks/use-cart'
import { useToast } from '@/hooks/use-toast'
import type { Product } from '@/lib/types'
import { formatPrice } from '@/lib/utils'
import { Minus, Plus, ShoppingCart } from 'lucide-react'

export default function ProductDetailsClient({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    addToCart(product, quantity)
    toast({
      title: 'Added to cart',
      description: `${quantity} x ${product.name} now in your cart.`,
    })
  }

  return (
    <div className="mt-6 space-y-6">
      <p className="text-3xl font-bold text-primary">{formatPrice(product.price)}</p>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="h-9 w-16 text-center"
            min="1"
          />
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9"
            onClick={() => setQuantity(quantity + 1)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <Button
          onClick={handleAddToCart}
          size="lg"
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
