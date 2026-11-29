import { motion, useInView, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

export const ease = [0.22, 1, 0.36, 1] as const
export const easeInOut = [0.76, 0, 0.24, 1] as const

/** false while the first-load intro is covering the page */
export const ReadyContext = createContext(true)
export const useReady = () => useContext(ReadyContext)

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  x?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Per-letter masked rise; words stay intact so wrapping is natural. */
export function Letters({
  text,
  className = '',
  delay = 0,
  stagger = 0.03,
  inView = false,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  inView?: boolean
}) {
  const ready = useReady()
  let i = 0
  const trigger = inView ? { whileInView: 'show', viewport: { once: true, margin: '-50px' } } : { animate: ready ? 'show' : 'hide' }
  const words = text.split(' ')
  return (
    <motion.span className={className} initial="hide" {...trigger} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi}>
          <span aria-hidden className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-top">
            {[...w].map((c, ci) => {
              const d = delay + i++ * stagger
              return (
                <motion.span
                  key={ci}
                  className="inline-block"
                  variants={{ hide: { y: '105%' }, show: { y: '0%', transition: { duration: 0.9, ease, delay: d } } }}
                >
                  {c}
                </motion.span>
              )
            })}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  )
}

/**
 * Display type whose letters widen and thicken as the cursor approaches.
 * Uses Anek Latin's wdth + wght axes; writes styles directly for 60fps.
 */
export function ProximityText({
  text,
  className = '',
  delay = 0,
  stagger = 0.045,
  radius = 300,
  rest = [92, 560],
  peak = [125, 800],
  inView = false,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  radius?: number
  rest?: [number, number]
  peak?: [number, number]
  inView?: boolean
}) {
  const ready = useReady()
  const ref = useRef<HTMLSpanElement>(null)
  const restCss = `'wdth' ${rest[0]}, 'wght' ${rest[1]}`

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const letters = [...el.querySelectorAll<HTMLSpanElement>('[data-l]')]
    const cur = letters.map(() => 0)
    const written = letters.map(() => -1)
    // Letter centres are cached relative to the container (offsets ignore the
    // reveal transforms), so a frame costs one rect read at most and zero per-letter reads.
    let centers: { x: number; y: number }[] = []
    let box = { left: 0, top: 0 }
    let boxDirty = true
    let active = false
    let raf = 0
    let mx = -1e4
    let my = -1e4
    const measure = () => {
      centers = letters.map((l) => ({ x: l.offsetLeft + l.offsetWidth / 2, y: l.offsetTop + l.offsetHeight / 2 }))
      boxDirty = true
    }
    const tick = () => {
      raf = 0
      if (boxDirty) {
        const r = el.getBoundingClientRect()
        box = { left: r.left, top: r.top }
        boxDirty = false
      }
      let moving = false
      for (let i = 0; i < letters.length; i++) {
        const c = centers[i]
        if (!c) continue
        const d = Math.hypot(mx - (box.left + c.x), my - (box.top + c.y))
        const t = Math.max(0, 1 - d / radius)
        const target = t * t * (3 - 2 * t)
        cur[i] += (target - cur[i]) * 0.18
        if (Math.abs(target - cur[i]) > 0.003) moving = true
        else cur[i] = target
        const q = Math.round(cur[i] * 200) / 200
        if (q === written[i]) continue
        written[i] = q
        const w = rest[0] + (peak[0] - rest[0]) * q
        const g = rest[1] + (peak[1] - rest[1]) * q
        letters[i].style.fontVariationSettings = `'wdth' ${w.toFixed(1)}, 'wght' ${g.toFixed(0)}`
      }
      if (moving) raf = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (active && !raf) raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
      kick()
    }
    const onScroll = () => {
      boxDirty = true
      kick()
    }
    const onLeave = () => {
      mx = -1e4
      my = -1e4
      kick()
    }
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting
      if (active) {
        boxDirty = true
        kick()
      }
    })
    io.observe(el)
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    measure()
    document.fonts?.ready.then(measure)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [radius, rest[0], rest[1], peak[0], peak[1]]) // eslint-disable-line react-hooks/exhaustive-deps

  let i = 0
  const trigger = inView ? { whileInView: 'show', viewport: { once: true, margin: '-50px' } } : { animate: ready ? 'show' : 'hide' }
  return (
    <motion.span ref={ref} className={`relative ${className}`} initial="hide" {...trigger} aria-label={text}>
      {text.split(' ').map((w, wi, arr) => (
        <span key={wi}>
          <span aria-hidden className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top">
            {[...w].map((c, ci) => {
              const d = delay + i++ * stagger
              return (
                <motion.span
                  key={ci}
                  data-l
                  className="inline-block"
                  style={{ fontVariationSettings: restCss }}
                  variants={{
                    hide: { y: '100%', scaleY: 1.6 },
                    show: { y: '0%', scaleY: 1, transition: { duration: 1.1, ease, delay: d } },
                  }}
                >
                  {c}
                </motion.span>
              )
            })}
          </span>
          {wi < arr.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  )
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%+=<>_'

/** Characters decode from noise. trigger: 'view' (once in view) or 'hover'. */
export function Scramble({
  text,
  className = '',
  trigger = 'view',
  delay = 0,
}: {
  text: string
  className?: string
  trigger?: 'view' | 'hover'
  delay?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const ready = useReady()
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const [out, setOut] = useState(text)
  const [shown, setShown] = useState(trigger === 'hover')
  const id = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  const play = useCallback(() => {
    const chars = [...text]
    const at = chars.map((_, i) => i * 1.1 + Math.random() * 7)
    let frame = 0
    clearInterval(id.current)
    id.current = setInterval(() => {
      frame++
      let done = true
      const s = chars
        .map((c, i) => {
          if (c === ' ' || frame >= at[i]) return c
          done = false
          return GLYPHS[(Math.random() * GLYPHS.length) | 0]
        })
        .join('')
      setOut(s)
      if (done) clearInterval(id.current)
    }, 32)
  }, [text])

  useEffect(() => {
    if (trigger !== 'view' || !inView || !ready) return
    const t = setTimeout(() => {
      setShown(true)
      play()
    }, delay * 1000)
    return () => clearTimeout(t)
  }, [trigger, inView, ready, delay, play])
  useEffect(() => () => clearInterval(id.current), [])
  useEffect(() => setOut(text), [text])

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={trigger === 'hover' ? play : undefined}
      style={{ opacity: shown ? 1 : 0 }}
      aria-label={text}
    >
      {trigger === 'hover' ? (
        <span className="relative inline-block" aria-hidden>
          <span className="invisible">{text}</span>
          <span className="pointer-events-none absolute inset-0 whitespace-nowrap">{out}</span>
        </span>
      ) : (
        <span aria-hidden>{out}</span>
      )}
    </span>
  )
}

function ScrollWord({ p, range, children, em }: { p: MotionValue<number>; range: [number, number]; children: string; em: boolean }) {
  const opacity = useTransform(p, range, [0.12, 1])
  return (
    <motion.span style={{ opacity }} className={`mr-[0.24em] inline-block ${em ? 'text-accent' : ''}`}>
      {children}
    </motion.span>
  )
}

/** Words light up as the paragraph scrolls through. `*word*` = accent. */
export function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const s = i / words.length
        return (
          <ScrollWord key={i} p={scrollYProgress} range={[s, s + 1 / words.length]} em={w.startsWith('*')}>
            {w.replace(/\*/g, '')}
          </ScrollWord>
        )
      })}
    </p>
  )
}

/** Mechanical rolling digits. */
export function Odometer({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const str = value.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <span ref={ref} className={`inline-flex items-baseline leading-none tabular-nums ${className}`} aria-label={prefix + str + suffix}>
      {prefix && <span aria-hidden>{prefix}</span>}
      {[...str].map((c, i) =>
        /\d/.test(c) ? (
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden">
            <motion.span
              className="flex flex-col"
              initial={{ y: '0em' }}
              animate={inView ? { y: `-${Number(c) + 10}em` } : {}}
              transition={{ duration: 1.6 + i * 0.18, ease }}
            >
              {Array.from({ length: 20 }, (_, d) => (
                <span key={d} className="block h-[1em] leading-none">
                  {d % 10}
                </span>
              ))}
            </motion.span>
          </span>
        ) : (
          <span key={i} aria-hidden>
            {c}
          </span>
        ),
      )}
      {suffix && <span aria-hidden>{suffix}</span>}
    </span>
  )
}

export function Magnetic({ children, strength = 0.25, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const cfg = { stiffness: 220, damping: 16, mass: 0.4 }
  const x = useSpring(0, cfg)
  const y = useSpring(0, cfg)
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className}`}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export function Marquee({ children, speed = 40, reverse = false, className = '' }: { children: ReactNode; speed?: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`marquee-parent flex overflow-hidden ${className}`}>
      <div className="marquee flex shrink-0 items-center" style={{ ['--marquee-speed' as string]: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {children}
        {children}
      </div>
    </div>
  )
}

export function Waveform({ bars = 14, className = '' }: { bars?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="wave-bar w-[2px] rounded-full bg-current"
          style={{ height: `${30 + ((i * 47) % 70)}%`, animationDelay: `${-((i * 0.17) % 1.2)}s` }}
        />
      ))}
    </span>
  )
}

/** Hairline that draws itself on view. */
export function Rule({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      className={`block h-px origin-left bg-line ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease, delay }}
    />
  )
}

/** Mono section label: `§ 02.1 — Story` with a hairline that draws to the edge. */
export function Label({ n, children, className = '' }: { n?: string; children: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted ${className}`}>
      {n && <span className="text-accent">§ {n}</span>}
      <Scramble text={children} />
      <Rule className="flex-1" delay={0.2} />
    </div>
  )
}
