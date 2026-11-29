import { motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Play } from '../icons'
import { useReady } from './motion'

export type TermLine = { cmd?: string; out?: string }

/** Types commands, prints output. Starts once ready and in view; can be replayed. */
export function Terminal({ lines, title = '~/mahesh — zsh', className = '', minH = 250 }: { lines: TermLine[]; title?: string; className?: string; minH?: number }) {
  const ready = useReady()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [run, setRun] = useState(0)
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)
  const go = ready && inView

  useEffect(() => {
    if (!go || line >= lines.length) return
    const l = lines[line]
    if (l.cmd && chars < l.cmd.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 28 + Math.random() * 42)
      return () => clearTimeout(t)
    }
    const t = setTimeout(
      () => {
        setLine((n) => n + 1)
        setChars(0)
      },
      l.cmd ? 420 : 120,
    )
    return () => clearTimeout(t)
  }, [go, line, chars, lines, run])

  const done = line >= lines.length
  return (
    <div ref={ref} className={`border border-fg bg-fg text-bg ${className}`}>
      <div className="flex items-center justify-between border-b border-bg/15 px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-bg/60">
        <span>{title}</span>
        <button
          onClick={() => {
            setLine(0)
            setChars(0)
            setRun((r) => r + 1)
          }}
          className={`flex items-center gap-1.5 transition-opacity hover:text-bg ${done ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <Play width={10} height={10} /> Replay
        </button>
      </div>
      <div className="p-5 font-mono text-[12.5px] leading-[1.95]" style={{ minHeight: minH }}>
        {lines.slice(0, line + 1).map((l, i) => {
          const current = i === line
          if (l.cmd)
            return (
              <p key={`${run}-${i}`} className="break-all">
                <span className="text-accent">$</span> {current ? l.cmd.slice(0, chars) : l.cmd}
                {current && <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[3px] bg-bg" />}
              </p>
            )
          if (current) return null
          return (
            <motion.p key={`${run}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-pre-wrap text-bg/60">
              {l.out}
            </motion.p>
          )
        })}
        {done && (
          <p>
            <span className="text-accent">$</span> <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[3px] bg-bg" />
          </p>
        )}
      </div>
    </div>
  )
}
