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
  const [priceFilter, setPriceFilter] = useState('all')
  const [qualityFilter, setQualityFilter] = useState('all')
  const [brandFilter, setBrandFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const nameMatch = product.name.toLowerCase().includes(search.toLowerCase())
        const priceMatch =
          priceFilter === 'all' ||
          (priceFilter === 'under-1000' && (product.salePrice ?? product.price) < 1000) ||
          (priceFilter === '1000-2000' && (product.salePrice ?? product.price) >= 1000 && (product.salePrice ?? product.price) <= 2000) ||
          (priceFilter === 'over-2000' && (product.salePrice ?? product.price) > 2000)
        const qualityMatch = qualityFilter === 'all' || product.quality === qualityFilter
        const brandMatch = brandFilter === 'all' || product.brand === brandFilter
        const typeMatch = typeFilter === 'all' || product.clothType === typeFilter

        return nameMatch && priceMatch && qualityMatch && brandMatch && typeMatch
      })
      .sort((a, b) => {
        if (sort === 'price-asc') return (a.salePrice ?? a.price) - (b.salePrice ?? b.price)
        if (sort === 'price-desc') return (b.salePrice ?? b.price) - (a.salePrice ?? a.price)
        return 0
      })
  }, [brandFilter, priceFilter, qualityFilter, search, sort, typeFilter])

  return (
    <div className="space-y-8">
      <div className="rounded-[1.5rem] bg-white p-6 shadow-soft sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Shop</p>
            <h1 className="mt-3 text-3xl font-semibold text-neutral-950">Browse the full CIDER edit</h1>
            <p className="mt-3 max-w-2xl text-sm text-neutral-600 sm:text-base">
              Explore polished staples and statement pieces from our Ethiopia-based collection. Pricing is shared after you decide to buy or reserve an item.
            </p>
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

        <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <label className="space-y-2 text-sm text-neutral-700">
            <span className="font-semibold">Price</span>
            <select value={priceFilter} onChange={(event) => setPriceFilter(event.target.value)} className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm outline-none">
              <option value="all">All prices</option>
              <option value="under-1000">Under 1000 ETB</option>
              <option value="1000-2000">1000–2000 ETB</option>
              <option value="over-2000">Over 2000 ETB</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-neutral-700">
            <span className="font-semibold">Quality</span>
            <select value={qualityFilter} onChange={(event) => setQualityFilter(event.target.value)} className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm outline-none">
              <option value="all">All qualities</option>
              <option value="Premium">Premium</option>
              <option value="Standard">Standard</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-neutral-700">
            <span className="font-semibold">Brand</span>
            <select value={brandFilter} onChange={(event) => setBrandFilter(event.target.value)} className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm outline-none">
              <option value="all">All brands</option>
              <option value="Cider">Cider</option>
              <option value="Maison Cider">Maison Cider</option>
              <option value="Noble">Noble</option>
              <option value="Urban Cider">Urban Cider</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-neutral-700">
            <span className="font-semibold">Cloth type</span>
            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm outline-none">
              <option value="all">All types</option>
              <option value="Shirt">Shirt</option>
              <option value="Jacket">Jacket</option>
              <option value="Trouser">Trouser</option>
              <option value="Cap">Cap</option>
              <option value="Accessory">Accessory</option>
              <option value="Underwear">Underwear</option>
            </select>
          </label>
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
