import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-semibold tracking-[0.24em] text-neutral-900">CIDER CLOTHING STORE</p>
          <p className="max-w-sm text-sm text-neutral-600">
            A modern fashion experience rooted in Ethiopia, designed for shoppers who want standout style, personal service, and a beautiful in-store feel online.
          </p>
          <p className="text-sm font-medium text-neutral-700">Visit us in Addis Ababa, Ethiopia</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-neutral-900">Shop</p>
            <Link to="/products" className="block text-neutral-600 transition hover:text-neutral-900">
              All products
            </Link>
            <Link to="/wishlist" className="block text-neutral-600 transition hover:text-neutral-900">
              Wishlist
            </Link>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-neutral-900">Support</p>
            <Link to="/account" className="block text-neutral-600 transition hover:text-neutral-900">
              Account access
            </Link>
            <a href="#story" className="block text-neutral-600 transition hover:text-neutral-900">
              Styling help
            </a>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-neutral-900">Follow</p>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="block text-neutral-600 transition hover:text-neutral-900">
              TikTok
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="block text-neutral-600 transition hover:text-neutral-900">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
