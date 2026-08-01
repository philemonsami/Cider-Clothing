import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, MapPinned, Navigation, Radio } from 'lucide-react'

/** Bole / Meskel Square area — Addis Ababa */
const STORE = {
  lat: 9.0108,
  lng: 38.7612,
  label: 'Cider Clothing Store',
  address: 'Bole / Meskel Square area, Addis Ababa, Ethiopia',
  zoom: 15,
}

function formatAddisTime(date: Date) {
  return new Intl.DateTimeFormat('en-ET', {
    timeZone: 'Africa/Addis_Ababa',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date)
}

function formatAddisDate(date: Date) {
  return new Intl.DateTimeFormat('en-ET', {
    timeZone: 'Africa/Addis_Ababa',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

function isOpenNow(date: Date) {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Addis_Ababa',
      hour: 'numeric',
      hour12: false,
    }).format(date),
  )
  const day = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Addis_Ababa',
    weekday: 'short',
  }).format(date)
  if (day === 'Sun') return hour >= 11 && hour < 18
  return hour >= 10 && hour < 20
}

export function StoreMap() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const open = isOpenNow(now)
  const mapSrc = useMemo(() => {
    const delta = 0.012
    const bbox = [
      STORE.lng - delta,
      STORE.lat - delta,
      STORE.lng + delta,
      STORE.lat + delta,
    ].join('%2C')
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${STORE.lat}%2C${STORE.lng}`
  }, [])

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${STORE.lat},${STORE.lng}`
  const openMapUrl = `https://www.openstreetmap.org/?mlat=${STORE.lat}&mlon=${STORE.lng}#map=${STORE.zoom}/${STORE.lat}/${STORE.lng}`

  return (
    <section className="overflow-hidden rounded-[1.75rem] border border-neutral-200/80 bg-neutral-950 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/20 text-accent">
            <MapPinned className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
            </span>
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Live store map</p>
            <p className="text-xs text-white/60">Real-time view • Africa/Addis_Ababa</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
              open ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/10 text-white/70'
            }`}
          >
            <Radio className={`h-3.5 w-3.5 ${open ? 'animate-pulse' : ''}`} />
            {open ? 'Open now' : 'Closed now'}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-1.5 text-right">
            <p className="font-display text-sm font-semibold tabular-nums tracking-wide text-white">
              {formatAddisTime(now)}
            </p>
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-white/50">{formatAddisDate(now)}</p>
          </div>
        </div>
      </div>

      <div className="relative aspect-[16/11] min-h-[280px] w-full sm:aspect-[16/9]">
        <iframe
          title="Cider Clothing Store location map"
          src={mapSrc}
          className="absolute inset-0 h-full w-full border-0 grayscale-[0.15] contrast-[1.05]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Atmospheric overlays */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,transparent_0%,rgba(10,10,12,0.15)_55%,rgba(10,10,12,0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-neutral-950/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-950/70 to-transparent" />

        <motion.div
          className="absolute left-4 top-4 max-w-[min(100%,18rem)] rounded-2xl border border-white/20 bg-neutral-950/75 p-4 text-white shadow-xl backdrop-blur-md sm:left-6 sm:top-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45 }}
        >
          <p className="font-display text-base font-semibold tracking-wide">{STORE.label}</p>
          <p className="mt-1 text-xs leading-5 text-white/70">{STORE.address}</p>
          <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
            {STORE.lat.toFixed(4)}° N · {STORE.lng.toFixed(4)}° E
          </p>
        </motion.div>

        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 sm:bottom-6 sm:left-6 sm:right-6 sm:justify-end">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#ff4a75]"
          >
            <Navigation className="h-4 w-4" />
            Get directions
          </a>
          <a
            href={openMapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <ExternalLink className="h-4 w-4" />
            Open full map
          </a>
        </div>
      </div>

      <div className="grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
        {[
          { label: 'Weekdays', value: '10:00 – 20:00' },
          { label: 'Saturday', value: '10:00 – 20:00' },
          { label: 'Sunday', value: '11:00 – 18:00' },
        ].map((row) => (
          <div key={row.label} className="bg-neutral-950 px-5 py-3.5">
            <p className="text-[0.65rem] uppercase tracking-[0.22em] text-white/45">{row.label}</p>
            <p className="mt-1 text-sm font-medium text-white/90">{row.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
