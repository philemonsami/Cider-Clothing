import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type CiderLogoProps = {
  to?: string
  size?: 'sm' | 'md' | 'lg'
  showWordmark?: boolean
  className?: string
  tone?: 'dark' | 'light'
}

const sizes = {
  sm: { mark: 36, text: 'text-base', gap: 'gap-2.5' },
  md: { mark: 44, text: 'text-lg', gap: 'gap-3' },
  lg: { mark: 64, text: 'text-2xl', gap: 'gap-3.5' },
}

export function CiderLogo({ to = '/', size = 'md', showWordmark = true, className = '', tone = 'dark' }: CiderLogoProps) {
  const s = sizes[size]
  const wordColor = tone === 'light' ? 'text-white' : 'text-neutral-950'

  const mark = (
    <motion.span
      className={`relative inline-flex shrink-0 items-center ${showWordmark ? s.gap : ''} ${className}`}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <svg
        width={s.mark}
        height={s.mark}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="drop-shadow-[0_8px_20px_rgba(255,92,138,0.35)]"
      >
        <defs>
          <linearGradient id="cider-orb" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF8FB0" />
            <stop offset="0.45" stopColor="#FF5C8A" />
            <stop offset="1" stopColor="#7B1E3A" />
          </linearGradient>
          <linearGradient id="cider-shine" x1="18" y1="10" x2="40" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id="cider-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.circle
          cx="32"
          cy="32"
          r="28"
          fill="url(#cider-orb)"
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.06 },
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
          style={{ originX: '32px', originY: '32px' }}
        />
        <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        <ellipse cx="24" cy="22" rx="10" ry="7" fill="url(#cider-shine)" />

        {/* Stylized C / apple bite */}
        <motion.path
          d="M42.5 20.5c-2.2-3.4-5.8-5.5-10.1-5.5-7.8 0-14.1 6.4-14.1 14.3s6.3 14.3 14.1 14.3c4.4 0 8.1-2.2 10.4-5.7"
          stroke="#fff"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
          filter="url(#cider-glow)"
          variants={{
            rest: { pathLength: 1, opacity: 1 },
            hover: { pathLength: 1, opacity: 1 },
          }}
        />
        <motion.path
          d="M34 12.2c1.6 2.4 1.4 5.2-.2 7.4"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          variants={{
            rest: { y: 0 },
            hover: { y: -1.5 },
          }}
        />
        <motion.circle
          cx="44.5"
          cy="32"
          r="3.2"
          fill="#FFE4EC"
          variants={{
            rest: { scale: 1, opacity: 0.95 },
            hover: { scale: 1.35, opacity: 1 },
          }}
        />
      </svg>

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
    <Link to={to} className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 rounded-xl">
      {mark}
    </Link>
  )
}
