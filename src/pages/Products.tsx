import { useMemo, useState } from 'react'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export function Products() {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        if (sort === 'price-asc') return (a.salePrice ?? a.price) - (b.salePrice ?? b.price)
        if (sort === 'price-desc') return (b.salePrice ?? b.price) - (a.salePrice ?? a.price)
        return 0
      })
  }, [search, sort])

  return (
    <div className="space-y-8">
      <div className="rounded-[1.5rem] bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Shop</p>
            <h1 className="mt-3 text-3xl font-semibold text-neutral-950">Browse all styles</h1>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <label className="flex w-full max-w-sm items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3">
              <span className="text-sm text-neutral-600">Search</span>
              <input
                className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                placeholder="Search products"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-300 focus:ring-2 focus:ring-brand/30"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)
        ) : (
          <div className="rounded-[1.5rem] bg-white p-10 text-center shadow-soft">
            <p className="text-lg font-semibold text-neutral-950">No products matched your search</p>
            <p className="mt-2 text-sm text-neutral-600">Try a different keyword, or clear filters to browse the full collection.</p>
          </div>
        )}
      </div>
    </div>
  )
}
