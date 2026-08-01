export function Wishlist() {
  return (
    <div className="rounded-[1.5rem] bg-white p-10 shadow-soft text-center">
      <p className="text-sm uppercase tracking-[0.24em] text-accent">Wishlist</p>
      <h1 className="mt-3 text-3xl font-semibold text-neutral-950">Your saved styles</h1>
      <p className="mt-4 text-sm text-neutral-600">
        Your wishlist is empty right now. Add a few favs and they’ll be waiting here when you return.
      </p>
    </div>
  )
}
