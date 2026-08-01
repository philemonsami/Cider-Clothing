import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type CiderLogoProps = {
  to?: string
  size?: 'sm' | 'md' | 'lg'
  /** Extra text next to the mark — logo.jpg already includes CIDER */
  showWordmark?: boolean
  className?: string
  tone?: 'dark' | 'light'
}

const sizes = {
  sm: { mark: 40, text: 'text-base', gap: 'gap-2.5' },
  md: { mark: 48, text: 'text-lg', gap: 'gap-3' },
  lg: { mark: 72, text: 'text-2xl', gap: 'gap-3.5' },
}

export function CiderLogo({ to = '/', size = 'md', showWordmark = false, className = '', tone = 'dark' }: CiderLogoProps) {
  const s = sizes[size]
  const wordColor = tone === 'light' ? 'text-white' : 'text-neutral-950'

  const mark = (
    <motion.span
      className={`relative inline-flex shrink-0 items-center ${showWordmark ? s.gap : ''} ${className}`}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
    >
      <img
        src="/logo.jpg"
        alt="CIDER Clothing"
        width={s.mark}
        height={s.mark}
        className="rounded-2xl object-cover shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-1 ring-black/15"
        style={{ width: s.mark, height: s.mark }}
      />

      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-[0.28em] ${wordColor} ${s.text}`}
            style={{ letterSpacing: '0.28em' }}
          >
            CIDER
          </span>
          <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-accent">
            Clothing
          </span>
        </span>
      ) : null}
    </motion.span>
  )

  if (!to) return mark

  return (
    <Link
      to={to}
      className="group inline-flex items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2"
      aria-label="CIDER Clothing home"
    >
      {mark}
    </Link>
  )
}
