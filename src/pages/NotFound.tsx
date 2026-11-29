import { motion } from 'motion/react'
import { Link } from 'react-router'
import { ProximityText } from '../components/motion'
import { ArrowRight } from '../icons'
import { wrap } from '../site'

export default function NotFound() {
  return (
    <section className={`${wrap} flex min-h-[92svh] flex-col justify-center pt-28`}>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        <span className="text-accent">§ 404</span> — no signal on this channel
      </p>
      <h1 className="vf mt-8 text-[clamp(80px,15vw,260px)] uppercase leading-[0.8]">
        <ProximityText text="Signal lost" />
      </h1>
      <svg viewBox="0 0 600 40" className="mt-10 h-10 w-full max-w-2xl text-accent" preserveAspectRatio="none">
        <motion.path
          d="M0 20 L180 20 L195 4 L210 36 L225 20 L600 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: 'easeInOut', delay: 0.6 }}
        />
      </svg>
      <Link to="/" className="group mt-10 inline-flex w-fit items-center gap-2 bg-accent px-6 py-3 text-accent-fg">
        Back to home <ArrowRight width={16} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  )
}
