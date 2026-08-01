import { Camera, Mail, MapPin, MessageCircleMore, Phone, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { StoreMap } from '../components/StoreMap'

export function Contact() {
  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200/70 bg-white px-6 py-10 shadow-soft sm:px-10">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-48 w-48 rounded-full bg-brand/20 blur-3xl" />
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Contact us</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] text-neutral-950 sm:text-5xl">
          Let’s help you find the perfect fit.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-600">
          Reach out for styling advice, bulk orders, or book a visit at our Addis Ababa store. Watch the live map below for our location and hours in real time.
        </p>
      </div>

      <StoreMap />

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[1.75rem] border border-neutral-200/80 bg-white/80 p-8 shadow-soft backdrop-blur-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Reach the team</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-neutral-950">Ways to connect</h2>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 transition hover:border-accent/30 hover:bg-white">
              <Phone className="mt-0.5 h-5 w-5 text-accent" />
              <div>
                <p className="font-semibold text-neutral-900">Call or WhatsApp</p>
                <a href="https://wa.me/251911234567" className="text-sm text-neutral-600 hover:text-neutral-900">
                  +251 911 234 567
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 transition hover:border-accent/30 hover:bg-white">
              <Mail className="mt-0.5 h-5 w-5 text-accent" />
              <div>
                <p className="font-semibold text-neutral-900">Email</p>
                <a href="mailto:hello@ciderethiopia.com" className="text-sm text-neutral-600 hover:text-neutral-900">
                  hello@ciderethiopia.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 transition hover:border-accent/30 hover:bg-white">
              <MapPin className="mt-0.5 h-5 w-5 text-accent" />
              <div>
                <p className="font-semibold text-neutral-900">Visit us</p>
                <p className="text-sm text-neutral-600">Addis Ababa, Ethiopia • Bole / Meskel Square area</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-800 transition hover:border-accent/40 hover:text-accent"
            >
              <Camera className="h-4 w-4" />
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-800 transition hover:border-accent/40 hover:text-accent"
            >
              <MessageCircleMore className="h-4 w-4" />
              TikTok
            </a>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#141414] via-[#2a1520] to-[#4b1d2d] p-8 text-white shadow-soft sm:p-10">
          <div className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">Message us</p>
          <h2 className="mt-3 font-display text-2xl font-semibold">Tell us what you’re looking for.</h2>
          <p className="mt-4 text-sm leading-8 text-white/80">
            Share your style goals and preferred looks, and we’ll guide you toward the best pieces for your wardrobe.
          </p>

          <form className="relative mt-8 space-y-4">
            <input
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/70 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/30"
              placeholder="Your name"
            />
            <input
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/70 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/30"
              placeholder="Your email"
            />
            <textarea
              className="min-h-32 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/70 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/30"
              placeholder="Tell us about your request"
            />
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4a75]"
            >
              <Send className="h-4 w-4" />
              Send message
            </button>
          </form>

          <p className="mt-6 text-sm text-white/70">
            Prefer to browse first?{' '}
            <Link to="/products" className="font-semibold text-white underline-offset-4 hover:underline">
              View the collection
            </Link>
          </p>
        </section>
      </div>
    </div>
  )
}
