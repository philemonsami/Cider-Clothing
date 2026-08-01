import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Search } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-display text-neutral-900">
          LUME
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <Link to="/products" className="text-sm font-medium text-neutral-700 transition hover:text-neutral-900">
            Shop
          </Link>
          <Link to="/wishlist" className="text-sm font-medium text-neutral-700 transition hover:text-neutral-900">
            Wishlist
          </Link>
          <Link to="/account" className="text-sm font-medium text-neutral-700 transition hover:text-neutral-900">
            Account
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Search"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-brand/50"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link
            to="/wishlist"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-brand/50"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
          </Link>
          <button
            type="button"
            aria-label="Open cart"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-brand/50"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
