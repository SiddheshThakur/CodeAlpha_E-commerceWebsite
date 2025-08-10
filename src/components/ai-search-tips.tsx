"use client"

import { useState, useEffect } from 'react'
import { Lightbulb } from 'lucide-react'
import { Skeleton } from './ui/skeleton'

const tips = [
  'Try searching for "red shirt" to see apparel.',
  'Filter by "Electronics" to find gadgets.',
  'Use the sort dropdown to find the best deals.',
  'Looking for a gift? Try searching for "leather".',
]

export function AiSearchTips() {
  const [tip, setTip] = useState('')

  useEffect(() => {
    setTip(tips[Math.floor(Math.random() * tips.length)])
  }, [])

  if (!tip) {
    return (
      <div className="flex items-center gap-2 p-3 text-sm">
        <Skeleton className="h-5 w-5 rounded-full" />
        <Skeleton className="h-4 w-48" />
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3 text-sm">
      <Lightbulb className="h-5 w-5 flex-shrink-0 text-primary" />
      <p className="text-primary/80">
        <span className="font-semibold">Pro Tip:</span> {tip}
      </p>
    </div>
  )
}
