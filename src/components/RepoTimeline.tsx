import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { repoUrl, repos, type Repo } from '../data'
import { ease } from './motion'

const START = new Date('2025-06-01').getTime()
const END = new Date('2026-12-31').getTime()
const pct = (d: string) => ((new Date(d).getTime() - START) / (END - START)) * 100
const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

const kindStyle: Record<Repo['kind'], string> = {
  case: 'bg-accent border-accent',
  study: 'bg-bg border-fg',
  fork: 'bg-bg border-muted border-dashed',
  wip: 'bg-muted border-muted',
}

/** Every public repo as a stem on a time axis, by last push date. */
export function RepoTimeline({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate()
  const [hover, setHover] = useState<string | null>(null)
  const lane = compact ? 18 : 26
  const placed = useMemo(() => {
    const sorted = [...repos].sort((a, b) => a.pushed.localeCompare(b.pushed))
    const lanes: number[] = []
    return sorted.map((r, order) => {
      const x = pct(r.pushed)
      let l = lanes.findIndex((last) => x - last > 3.2)
      if (l === -1) l = lanes.length
      lanes[l] = x
      return { r, x, l, order }
    })
  }, [])
  const maxLane = Math.max(...placed.map((p) => p.l)) + 1
  const months = useMemo(() => {
    const out: { x: number; label: string; major: boolean }[] = []
    const d = new Date(START)
    while (d.getTime() <= END) {
      const m = d.getMonth()
      out.push({ x: ((d.getTime() - START) / (END - START)) * 100, label: d.toLocaleDateString('en-GB', { month: 'short' }) + (m === 0 ? ` ’${String(d.getFullYear()).slice(2)}` : ''), major: m % 3 === 0 })
      d.setMonth(m + 1)
    }
    return out
  }, [])
  const height = maxLane * lane + 30
  const shown = placed.find((p) => p.r.name === hover)

  return (
    <div>
      <div className="relative" style={{ height: height + 34 }}>
        {/* axis */}
        <motion.span
          className="absolute inset-x-0 h-px origin-left bg-fg"
          style={{ top: height }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
        />
        {months.map((m) => (
          <span key={m.x} className="absolute" style={{ left: `${m.x}%`, top: height }}>
            <span className={`block w-px bg-fg ${m.major ? 'h-2' : 'h-1'}`} />
            {(m.major || !compact) && (
              <span className={`absolute left-0 top-3 -translate-x-1/2 whitespace-nowrap font-mono text-[9.5px] uppercase tracking-wider ${m.major ? 'text-fg' : 'text-muted'} ${compact || m.major ? '' : 'hidden lg:block'}`}>
                {m.label}
              </span>
            )}
          </span>
        ))}
        {placed.map(({ r, x, l, order }) => {
          const top = height - (l + 1) * lane
          const active = hover === r.name
          return (
            <div key={r.name} className="absolute" style={{ left: `${x}%`, top, height: (l + 1) * lane }}>
              <motion.span
                className={`absolute left-0 top-0 w-px origin-bottom ${active ? 'bg-accent' : 'bg-line'}`}
                style={{ height: '100%' }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: 0.5 + order * 0.05 }}
              />
              <motion.span
                className="absolute -left-[5px] -top-[5px] block"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.8 + order * 0.05 }}
              >
                <button
                  aria-label={r.name}
                  onMouseEnter={() => setHover(r.name)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(r.name)}
                  onBlur={() => setHover(null)}
                  onClick={() => (r.slug ? navigate(`/lab/${r.slug}`) : window.open(repoUrl(r.name), '_blank', 'noreferrer'))}
                  data-cursor={r.slug ? 'Case study' : 'GitHub'}
                  className={`block size-[11px] border transition-transform duration-300 ${kindStyle[r.kind]} ${active ? 'scale-[1.7]' : ''}`}
                />
              </motion.span>
            </div>
          )
        })}
        <AnimatePresence>
          {shown && (
            <motion.div
              key={shown.r.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute z-10 w-[260px] border border-fg bg-bg p-3"
              style={{
                left: `clamp(0px, calc(${shown.x}% - 130px), calc(100% - 260px))`,
                top: Math.max(0, height - (shown.l + 1) * lane - 96),
              }}
            >
              <p className="flex justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                <span>{fmt(shown.r.pushed)}</span>
                <span>{shown.r.kind === 'case' ? 'case study' : shown.r.kind}</span>
              </p>
              <p className="mt-1.5 truncate font-mono text-[13px]">{shown.r.name}</p>
              <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted">{shown.r.desc}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {!compact && (
        <div className="mt-6 flex flex-wrap gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {[
            ['case', 'Case study'],
            ['study', 'Study / experiment'],
            ['fork', 'Fork · contribution'],
            ['wip', 'In progress'],
          ].map(([k, l]) => (
            <span key={k} className="flex items-center gap-2">
              <span className={`size-[9px] border ${kindStyle[k as Repo['kind']]}`} /> {l}
            </span>
          ))}
          <span className="ml-auto">By last push · hover a stem</span>
        </div>
      )}
    </div>
  )
}
