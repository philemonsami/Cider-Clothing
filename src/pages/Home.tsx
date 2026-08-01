import { motion } from 'framer-motion'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'

const moods = ['Clean Girl', 'Y2K', 'Cottagecore', 'Streetwear']

export function Home() {
  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-[1.5rem] bg-white px-6 py-10 shadow-soft sm:px-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">New drop</p>
            <h1 className="max-w-xl text-4xl font-display font-semibold tracking-[-0.04em] text-neutral-950 sm:text-5xl">
              Viral-ready outfits with a premium feel.
            </h1>
            <p className="max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
              Shop LUME for elevated everyday staples, mood-based styling, and polished product stories built for social-first shopping.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4a75] focus:outline-none focus:ring-2 focus:ring-accent/40">
                Shop new arrivals
              </button>
              <button className="rounded-2xl border border-neutral-200 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-brand/30">
                Explore trends
              </button>
            </div>
          </div>
          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="relative overflow-hidden rounded-[1.5rem] bg-neutral-100">
                <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="rounded-[1.5rem] bg-white px-6 py-8 shadow-soft sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Shop by mood</p>
            <h2 className="mt-3 text-2xl font-semibold text-neutral-950">Tap a vibe to shop curated edits.</h2>
          </div>
          <button className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-brand/30">
            View all
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {moods.map((mood) => (
            <button
              key={mood}
              type="button"
              className="group rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-6 text-left transition hover:border-neutral-300 hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30"
            >
              <p className="text-sm font-semibold text-neutral-900">{mood}</p>
              <p className="mt-2 text-sm text-neutral-600">Styled picks for your next drop.</p>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Trending now</p>
            <h2 className="mt-3 text-3xl font-semibold text-neutral-950">Top TikTok picks</h2>
          </div>
          <p className="max-w-xl text-sm text-neutral-600 sm:text-base">
            The styles that are generating buzz — trending tags, high reviews, and social-ready fit.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(4, 8).map((product) => (
            <div key={product.id} className="rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 overflow-hidden rounded-[1.5rem]"><img src={product.images[0]} alt={product.name} className="h-56 w-full object-cover" /></div>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-neutral-900">{product.name}</p>
                <p className="text-sm text-neutral-600">{product.category}</p>
                <div className="flex items-center gap-2 text-sm text-neutral-900">
                  <span>⭐⭐⭐⭐☆</span>
                  <span>({product.reviewCount})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[1.5rem] bg-accent px-6 py-10 text-white shadow-soft sm:px-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-white/90">Get 10% off</p>
            <h2 className="mt-3 text-3xl font-semibold">Sign up for early drops and viral edits.</h2>
            <p className="mt-4 max-w-xl text-sm text-white/90 sm:text-base">
              Be first to shop new arrivals and get member-only styling updates that feel elevated and effortless.
            </p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="min-w-0 flex-1 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button type="submit" className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100">
              Join now
            </button>
          </form>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-neutral-950">New arrivals</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}
