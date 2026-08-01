import { Link } from 'react-router-dom'
import { CiderLogo } from './CiderLogo'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-neutral-200/80 bg-neutral-950 text-white">
      <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-brand/30 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="space-y-4">
          <CiderLogo to="/" size="lg" tone="light" showWordmark={false} />
          <p className="max-w-sm text-sm leading-7 text-white/65">
            A modern fashion experience rooted in Ethiopia — standout style, personal service, and a beautiful in-store feel online.
          </p>
          <p className="text-sm font-medium text-white/85">Visit us in Addis Ababa, Ethiopia</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Shop</p>
            <Link to="/products" className="block text-white/60 transition hover:text-white">
              All products
            </Link>
            <Link to="/wishlist" className="block text-white/60 transition hover:text-white">
              Wishlist
            </Link>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Support</p>
            <Link to="/account" className="block text-white/60 transition hover:text-white">
              Account access
            </Link>
            <Link to="/contact" className="block text-white/60 transition hover:text-white">
              Find the store
            </Link>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Follow</p>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="block text-white/60 transition hover:text-white">
              TikTok
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="block text-white/60 transition hover:text-white">
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-4 text-center text-xs tracking-[0.2em] text-white/40">
        © {new Date().getFullYear()} CIDER CLOTHING · ADDIS ABABA
      </div>
    </footer>
  )
}
