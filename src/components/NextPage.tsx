import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from '../icons'
import { pageFor, wrap } from '../site'
import { ChapterLabels } from './ChapterLabels'
import { Scramble, easeInOut } from './motion'

/** Oversized "next chapter" link; on hover a cobalt field rises and the type stretches wide. */
export function NextPage({ to, label, n }: { to: string; label: string; n: string }) {
  const chapter = pageFor(to, true)
  const [hover, setHover] = useState(false)
  return (
    <section className="relative border-t border-line">
      <Link
        to={to}
        data-cursor="Next"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="group relative block overflow-hidden"
      >
        <div className="absolute inset-0 flex">
          {Array.from({ length: 6 }, (_, i) => (
            <motion.span
              key={i}
              className="h-full flex-1 origin-bottom bg-accent"
              initial={false}
              animate={{ scaleY: hover ? 1 : 0 }}
              transition={{ duration: 0.6, ease: easeInOut, delay: (hover ? i : 5 - i) * 0.035 }}
            />
          ))}
        </div>
        <div className={`${wrap} relative py-16 transition-colors duration-500 lg:py-24 ${hover ? 'text-accent-fg' : ''}`}>
          <div className={`flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-500 ${hover ? 'text-accent-fg/80' : 'text-muted'}`}>
            <span>
              § {n} — <Scramble text="Next chapter" />
            </span>
            {chapter && <ChapterLabels labels={chapter} className="text-[16px] sm:text-[18px]" />}
          </div>
          <div className="mt-6 flex items-end justify-between gap-6">
            <span
              className="vf block text-[clamp(56px,11vw,200px)] uppercase leading-[0.8] tracking-[-0.02em]"
              style={{ fontVariationSettings: hover ? "'wdth' 125, 'wght' 760" : "'wdth' 78, 'wght' 600" }}
            >
              {label}
            </span>
            <motion.span animate={{ x: hover ? 0 : -16, rotate: hover ? 0 : -45 }} transition={{ duration: 0.6, ease: easeInOut }} className="mb-3 shrink-0">
              <ArrowRight width={64} height={64} strokeWidth={1} />
            </motion.span>
          </div>
        </div>
      </Link>
    </section>
  )
}
