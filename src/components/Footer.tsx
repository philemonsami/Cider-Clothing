import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-neutral-900">LUME</p>
          <p className="max-w-sm text-sm text-neutral-600">
            Clean, social-first fashion for Gen Z shoppers. Trendy products, bold visuals, and easy browsing.
          </p>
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
            <a href="#" className="block text-neutral-600 transition hover:text-neutral-900">
              Shipping
            </a>
            <a href="#" className="block text-neutral-600 transition hover:text-neutral-900">
              Returns
            </a>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-neutral-900">Follow</p>
            <a href="#" className="block text-neutral-600 transition hover:text-neutral-900">
              TikTok
            </a>
            <a href="#" className="block text-neutral-600 transition hover:text-neutral-900">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
