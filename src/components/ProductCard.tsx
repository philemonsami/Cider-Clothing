import { useState } from 'react'
import type { Product } from '../types/product'
import { motion } from 'framer-motion'
import { Eye, Sparkles } from 'lucide-react'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [showPrice, setShowPrice] = useState(false)

  return (
    <motion.article
      layout
      className="group overflow-hidden rounded-[1.5rem] border border-neutral-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition hover:-translate-y-1.5 hover:border-accent/25 hover:shadow-[0_24px_60px_rgba(255,92,138,0.12)]"
    >
      <div className="relative overflow-hidden bg-neutral-100">
        <img src={product.images[0]} alt={product.name} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
        {product.salePrice ? (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
            Limited offer
          </span>
        ) : null}
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-neutral-950">{product.name}</h3>
          <span className="text-sm text-neutral-500">{product.category}</span>
        </div>
        <p className="text-sm text-neutral-600">{product.moodTags.join(' • ')}</p>
        <div className="flex min-h-10 items-center justify-between gap-3">
          <div className="flex flex-col gap-1 text-sm font-semibold text-neutral-900">
            {showPrice ? (
              <div className="flex items-center gap-2">
                <span>{product.salePrice ?? product.price} ETB</span>
                {product.salePrice ? <span className="text-sm text-neutral-500 line-through">{product.price} ETB</span> : null}
              </div>
            ) : (
              <span className="text-sm font-medium text-amber-600">Price available on request</span>
            )}
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">{product.brand} • {product.quality}</span>
          </div>
          <button
            type="button"
            onClick={() => setShowPrice((value) => !value)}
            className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-semibold text-neutral-800 transition hover:border-neutral-300 hover:bg-white"
          >
            <Eye className="h-4 w-4" />
            {showPrice ? 'Hide' : 'Reveal'}
          </button>
        </div>
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent">
          <Sparkles className="h-4 w-4" />
          Reserve this look
        </button>
      </div>
    </motion.article>
  )
}
