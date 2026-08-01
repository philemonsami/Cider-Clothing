export function Account() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
      <section className="rounded-[1.5rem] bg-white p-10 shadow-soft">
        <p className="text-sm uppercase tracking-[0.24em] text-accent">Account</p>
        <h1 className="mt-3 text-3xl font-semibold text-neutral-950">Welcome back</h1>
        <p className="mt-4 text-sm text-neutral-600">Login or create an account to save orders, wishlist items, and track your style queue.</p>
        <div className="mt-8 space-y-4">
          <button className="w-full rounded-2xl bg-accent px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#ff4a75] focus:outline-none focus:ring-2 focus:ring-accent/40">
            Continue as guest
          </button>
          <button className="w-full rounded-2xl border border-neutral-200 bg-white px-6 py-4 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-brand/30">
            Sign in / register
          </button>
        </div>
      </section>
      <section className="rounded-[1.5rem] bg-white p-10 shadow-soft">
        <p className="text-sm uppercase tracking-[0.24em] text-accent">Order history</p>
        <div className="mt-6 rounded-[1.5rem] border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center">
          <p className="text-base font-semibold text-neutral-950">No orders yet</p>
          <p className="mt-2 text-sm text-neutral-600">Once you place an order, it will appear here with tracking and delivery details.</p>
        </div>
      </section>
    </div>
  )
}
