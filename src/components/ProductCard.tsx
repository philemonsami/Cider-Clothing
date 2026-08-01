import type { Product } from '../types/product'
import { motion } from 'framer-motion'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      layout
      className="group overflow-hidden rounded-[1.5rem] border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative overflow-hidden bg-neutral-100">
        <img src={product.images[0]} alt={product.name} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
        {product.salePrice ? (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
            Sale
          </span>
        ) : null}
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-neutral-950">{product.name}</h3>
          <span className="text-sm text-neutral-500">{product.category}</span>
        </div>
        <p className="text-sm text-neutral-600">{product.moodTags.join(' • ')}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
            <span>${product.salePrice ?? product.price}</span>
            {product.salePrice ? <span className="text-sm text-neutral-500 line-through">${product.price}</span> : null}
          </div>
          <button className="rounded-2xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a08cf5] focus:outline-none focus:ring-2 focus:ring-brand/40">
            Add
          </button>
        </div>
      </div>
    </motion.article>
  )
}
