import { motion } from 'motion/react'
import { useReady } from './motion'

type Line = { t: string; text: string }

/**
 * Text that arrives like an aligned speech transcript: word-level timing,
 * a marker sweeping each word, and key phrases left highlighted.
 */
export function Transcript({
  lines,
  keep = [],
  delay = 0,
  pace = 0.085,
  className = '',
}: {
  lines: Line[]
  keep?: string[]
  delay?: number
  pace?: number
  className?: string
}) {
  const ready = useReady()
  let idx = 0
  const total = lines.reduce((n, l) => n + l.text.split(' ').length, 0)
  return (
    <div className={className}>
      {lines.map((l, li) => {
        const words = l.text.split(' ')
        const lineStart = delay + idx * pace
        return (
          <p key={li} className="grid grid-cols-[auto_1fr] gap-x-5">
            <motion.span
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ delay: lineStart }}
              className="pt-[0.55em] font-mono text-[11px] tabular-nums text-muted"
            >
              [{l.t}]
            </motion.span>
            <span>
              {words.map((w, wi) => {
                const d = delay + idx++ * pace
                const kept = keep.includes(w.toLowerCase().replace(/[^a-z-]/g, ''))
                return (
                  <motion.span
                    key={wi}
                    className="relative isolate mr-[0.26em] inline-block"
                    initial={{ opacity: 0.1 }}
                    animate={ready ? { opacity: 1 } : {}}
                    transition={{ delay: d, duration: 0.15 }}
                  >
                    <motion.span
                      aria-hidden
                      className="absolute -inset-x-[0.12em] bottom-[0.08em] -z-10 h-[0.36em] origin-left bg-hi"
                      initial={{ scaleX: 0, opacity: 1 }}
                      animate={ready ? (kept ? { scaleX: 1 } : { scaleX: [0, 1, 1], opacity: [1, 1, 0] }) : {}}
                      transition={kept ? { delay: delay + total * pace + wi * 0.04, duration: 0.5, ease: 'easeOut' } : { delay: d, duration: 0.5, times: [0, 0.3, 1] }}
                    />
                    {w}
                  </motion.span>
                )
              })}
              {li === lines.length - 1 && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={ready ? { opacity: 1 } : {}}
                  transition={{ delay: delay + total * pace }}
                  className="caret inline-block h-[0.9em] w-[0.08em] translate-y-[0.12em] bg-accent"
                />
              )}
            </span>
          </p>
        )
      })}
    </div>
  )
}
