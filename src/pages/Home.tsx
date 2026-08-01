import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'

const moods = ['Addis Chic', 'Ethiopian Luxe', 'Weekend Glow', 'Street Edit']
const highlights = [
  'Styling help for every occasion',
  'Personalized picks from Ethiopia-based fashion experts',
  'Fast ordering and local pickup support',
]

export function Home() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-neutral-950 shadow-[0_32px_90px_rgba(0,0,0,0.26)]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80"
        >
          <source src="/ssstik.io_@_cider_brand_1785609177032.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_35%),linear-gradient(120deg,_rgba(16,16,16,0.86),_rgba(16,16,16,0.55))]" />

        <div className="relative grid gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-16">
          <div className="max-w-2xl space-y-6 text-white">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-white/90">
              <Sparkles className="h-4 w-4" />
              Cider Clothing Store • Ethiopia
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Curated fashion that feels bold, elevated, and made for the city.
            </h1>
            <p className="max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Discover statement pieces, effortless essentials, and personalized styling from our Ethiopian fashion destination in Addis Ababa.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4a75]"
              >
                Explore the collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#story"
                className="rounded-2xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Why customers love us
              </a>
            </div>
          </div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="relative overflow-hidden rounded-[1.5rem] border border-white/20 bg-white/10 backdrop-blur-md">
                <img src={product.images[0]} alt={product.name} className="h-56 w-full object-cover" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="story" className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[1.5rem] bg-white p-8 shadow-soft sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Why CIDER</p>
          <h2 className="mt-3 text-3xl font-semibold text-neutral-950">A premium experience that feels personal from the first click.</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-600">
            We blend bold fashion, warm customer care, and a seamless online journey so you can shop confidently, ask for styling support, and discover pieces that speak to your energy.
          </p>
          <div className="mt-6 space-y-3">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700">
                <Star className="h-4 w-4 text-accent" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-gradient-to-br from-[#1f1f1f] via-[#252525] to-[#4b1d2d] p-8 text-white shadow-soft sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">Visit us</p>
          <h3 className="mt-3 text-2xl font-semibold">Located in Addis Ababa, Ethiopia</h3>
          <p className="mt-4 text-sm leading-7 text-white/80">
            Stop by for styling sessions, personal fittings, and the latest arrivals curated for the city and beyond.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
            <MapPin className="h-4 w-4" />
            Bole / Meskel Square area
          </div>
        </div>
      </section>

      <section className="rounded-[1.5rem] bg-white px-6 py-8 shadow-soft sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Shop by mood</p>
            <h2 className="mt-3 text-2xl font-semibold text-neutral-950">Pick a vibe and let us build your next look.</h2>
          </div>
          <Link to="/products" className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-brand/30">
            View all styles
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {moods.map((mood) => (
            <button
              key={mood}
              type="button"
              className="group rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-6 text-left transition hover:border-neutral-300 hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30"
            >
              <p className="text-sm font-semibold text-neutral-900">{mood}</p>
              <p className="mt-2 text-sm text-neutral-600">Curated picks for your next drop.</p>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Trending now</p>
            <h2 className="mt-3 text-3xl font-semibold text-neutral-950">Fresh looks for the city and beyond</h2>
          </div>
          <p className="max-w-xl text-sm text-neutral-600 sm:text-base">
            Browse the pieces customers are loving most — with pricing revealed once you decide to buy or reserve.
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
            <p className="text-sm uppercase tracking-[0.24em] text-white/90">Stay in the loop</p>
            <h2 className="mt-3 text-3xl font-semibold">Join the list for first access to new drops.</h2>
            <p className="mt-4 max-w-xl text-sm text-white/90 sm:text-base">
              Be first to discover new arrivals and receive styling updates tailored to your next look.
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
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold text-neutral-950">Ready-to-love arrivals</h2>
          <Link to="/products" className="text-sm font-semibold text-neutral-700 transition hover:text-neutral-950">
            Browse full catalog
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}
