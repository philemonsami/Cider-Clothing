import { Link, NavLink } from 'react-router-dom'
import { Heart, MapPin, Search, ShoppingBag } from 'lucide-react'
import { CiderLogo } from './CiderLogo'

const navItems = [
  { to: '/products', label: 'Shop' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/contact', label: 'Contact' },
  { to: '/account', label: 'Account' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/40 bg-white/75 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <CiderLogo size="md" showWordmark={false} />
          <span className="hidden items-center gap-1.5 rounded-full border border-neutral-200/80 bg-neutral-50/90 px-3 py-1 text-xs font-medium text-neutral-700 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            Addis Ababa
          </span>
        </div>

        <nav className="hidden items-center gap-1 rounded-full border border-neutral-200/70 bg-neutral-50/60 p-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-neutral-950 text-white shadow-sm'
                    : 'text-neutral-700 hover:bg-white hover:text-neutral-950'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Search"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-800 transition hover:border-accent/40 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link
            to="/wishlist"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-800 transition hover:border-accent/40 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
          </Link>
          <button
            type="button"
            aria-label="Open cart"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-800 transition hover:border-accent/40 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent text-xs font-semibold text-white shadow-[0_0_0_3px_rgba(255,255,255,0.9)]">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
