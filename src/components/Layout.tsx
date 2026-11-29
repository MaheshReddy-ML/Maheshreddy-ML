import Lenis from 'lenis'
import { AnimatePresence, MotionConfig, cancelFrame, frame, motion, useMotionValue, useScroll, useSpring } from 'motion/react'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation, useOutlet } from 'react-router'
import { profile } from '../data'
import { ArrowUpRight, Github, Linkedin, Mail, Mic, Moon, Pen, Search, Sun } from '../icons'
import { isActive, pageFor, pages, railPages, wrap, type ChapterTranslations } from '../site'
import { ChapterLabels } from './ChapterLabels'
import { CommandPalette } from './CommandPalette'
import { Magnetic, ProximityText, ReadyContext, Scramble, ease, easeInOut, useReady } from './motion'
import { PaletteContext, THEME_EVENT, usePalette } from './palette'
import { scrollToTarget, setLenis } from './scroll'

/** Ticks in its own component so only this text node re-renders each second. */
function Clock({ className = '' }: { className?: string }) {
  return <span className={className}>{useClock()}</span>
}

function useClock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return t.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false })
}

function useTheme() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const toggle = (e?: MouseEvent | { clientX: number; clientY: number }) => {
    const next = !dark
    const apply = () => {
      document.documentElement.classList.toggle('dark', next)
      flushSync(() => setDark(next))
    }
    if (!('startViewTransition' in document) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    const x = e?.clientX ?? innerWidth / 2
    const y = e?.clientY ?? innerHeight / 2
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }
  const toggleRef = useRef(toggle)
  toggleRef.current = toggle
  useEffect(() => {
    const on = () => toggleRef.current()
    window.addEventListener(THEME_EVENT, on)
    return () => window.removeEventListener(THEME_EVENT, on)
  }, [])
  return [dark, toggle] as const
}

function Header({ ready }: { ready: boolean }) {
  const { pathname } = useLocation()
  const [dark, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const palette = usePalette()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease, delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled || open ? 'border-b border-line bg-bg/95' : 'border-b border-transparent'
        }`}
      >
        <div className="flex h-[68px] items-center gap-3 px-5 sm:gap-6 md:px-10">
          <Link to="/" aria-label="Mahesh Reddy — Home" className="flex items-center gap-3" data-cursor="Home">
            <img src="/favicon.svg" alt="" width={36} height={36} />
            <span className="hidden text-[15px] font-medium tracking-tight sm:inline">{profile.name}</span>
          </Link>

          <nav className="ml-auto hidden items-center gap-6 xl:flex">
            {pages.map((p, i) => {
              const on = isActive(p.path, pathname)
              return (
                <Link key={p.path} to={p.path} className={`group relative flex items-center gap-1.5 py-2 text-[14px] transition-colors ${on ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                  <span className="font-mono text-[9.5px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <Scramble trigger="hover" text={p.label} />
                  {on && <motion.span layoutId="nav-mark" className="absolute -bottom-[1px] left-0 h-[2px] w-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                </Link>
              )
            })}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-8">
            <span className="hidden font-mono text-[11px] tabular-nums tracking-wider text-muted 2xl:inline">
              HYD <Clock />
            </span>
            <button onClick={() => palette.open()} aria-label="Search" className="group flex h-9 items-center gap-2 border border-line px-2.5 transition-colors hover:border-fg">
              <Search width={15} height={15} />
              <kbd className="hidden font-mono text-[10px] text-muted md:inline">⌘K</kbd>
            </button>
            <button onClick={() => palette.open({ listen: true })} aria-label="Voice navigation" data-cursor="Speak" className="grid size-9 place-items-center border border-line transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg">
              <Mic width={15} height={15} />
            </button>
            <button onClick={toggle} aria-label="Toggle theme" className="grid size-9 place-items-center overflow-hidden border border-line transition-colors hover:border-fg">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={dark ? 'm' : 's'} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.25 }}>
                  {dark ? <Moon width={16} height={16} /> : <Sun width={16} height={16} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <div className="ml-2 hidden sm:block">
              <Magnetic>
                <Link to="/contact" className="group relative flex items-center gap-2 overflow-hidden bg-fg px-4 py-2.5 text-[14px] whitespace-nowrap text-bg">
                  <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100" />
                  <span className="relative group-hover:text-accent-fg">Let's collaborate</span>
                  <ArrowUpRight width={15} height={15} className="relative transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent-fg" />
                </Link>
              </Magnetic>
            </div>
            <button onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-navigation" className="relative grid size-9 place-items-center xl:hidden">
              <motion.span animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} className="absolute h-px w-6 bg-fg" />
              <motion.span animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} className="absolute h-px w-6 bg-fg" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)', pointerEvents: 'none' }}
            transition={{ duration: 0.7, ease: easeInOut }}
            id="mobile-navigation"
            className="fixed inset-0 z-40 flex flex-col justify-center-safe overflow-y-auto bg-bg px-6 pt-20 pb-6 xl:hidden"
          >
            {pages.map((p, i) => (
              <motion.div key={p.path} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.05, duration: 0.6, ease }} className="border-b border-line">
                <Link to={p.path} onClick={() => setOpen(false)} className="flex flex-wrap items-baseline justify-between gap-x-2 py-3">
                  <span className={`vf vf-cond text-[clamp(30px,9vw,44px)] uppercase leading-none ${isActive(p.path, pathname) ? 'text-accent' : ''}`}>{p.label}</span>
                  <ChapterLabels labels={p} className="text-right text-[14px] text-muted max-sm:flex-col max-sm:items-end" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function SideRail({ ready }: { ready: boolean }) {
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const current = pathname.startsWith('/repositories') ? '/lab' : railPages.find((p) => isActive(p.path, pathname))?.path
  const idx = Math.max(0, railPages.findIndex((p) => p.path === current))

  return (
    <motion.aside
      initial={{ opacity: 0, x: -16 }}
      animate={ready ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1, ease, delay: 0.4 }}
      className="fixed left-10 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <p className="flex items-baseline gap-2 font-mono text-[11px] tracking-wider text-muted">
        <span className="relative inline-block h-[1.3em] w-[2.2ch] overflow-hidden text-fg">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={idx} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.5, ease }} className="absolute inset-0">
              {String(idx + 1).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </span>
        — 06
      </p>
      <ul className="mt-8 space-y-4">
        {railPages.map((p) => {
          const on = p.path === current
          return (
            <li key={p.path}>
              <Link to={p.path} className={`group flex items-center gap-3 text-[12.5px] transition-colors ${on ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                <span className={`h-px transition-[width,background-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? 'w-[22px] bg-accent' : 'w-2 bg-muted'}`} />
                {p.label}
              </Link>
            </li>
          )
        })}
      </ul>
      <div className="relative mt-10 h-24 w-px bg-line">
        <motion.span style={{ scaleY: fill }} className="absolute inset-0 origin-top bg-accent" />
      </div>
    </motion.aside>
  )
}

/** Six hairline column guides, fixed to the viewport. */
function Guides() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden md:block" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.span
          key={i}
          className="absolute inset-y-0 w-px origin-top bg-line opacity-60"
          style={{ left: `${(i * 100) / 6}%` }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.6, ease: easeInOut, delay: 0.2 + i * 0.08 }}
        />
      ))}
    </div>
  )
}

/**
 * A solid, rounded arrow pointer. Its position is written straight to the DOM
 * inside the pointer event (zero frame lag), colours come from theme classes so
 * it always matches the current theme, and only the name tag trails on a spring.
 */
const ARROW = 'M2.2 2.2 L2.2 25.4 L9.4 18.9 L19.8 18.7 Z'

function Cursor() {
  const el = useRef<HTMLDivElement>(null)
  const tagX = useMotionValue(-100)
  const tagY = useMotionValue(-100)
  const sx = useSpring(tagX, { stiffness: 600, damping: 38, mass: 0.4 })
  const sy = useSpring(tagY, { stiffness: 600, damping: 38, mass: 0.4 })
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [down, setDown] = useState(false)
  const [visible, setVisible] = useState(false)
  const [text, setText] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')
  }, [])

  useEffect(() => {
    if (!enabled) return
    let lastTarget: EventTarget | null = null
    const move = (e: PointerEvent) => {
      if (el.current) el.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      tagX.set(e.clientX)
      tagY.set(e.clientY)
      setVisible(true)
      // hit-testing only when the element under the pointer changes
      if (e.target === lastTarget) return
      lastTarget = e.target
      const t = e.target as HTMLElement
      setLabel((t.closest?.('[data-cursor]') as HTMLElement | null)?.dataset.cursor ?? null)
      setHover(!!t.closest?.('a,button,[data-cursor],[role="button"],label'))
      setText(!!t.closest?.('input,textarea,[contenteditable="true"]'))
    }
    const press = () => setDown(true)
    const release = () => setDown(false)
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', press, { passive: true })
    window.addEventListener('pointerup', release, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [enabled, tagX, tagY])

  if (!enabled) return null
  const show = visible && !text
  return (
    <>
      <div ref={el} className="mr-cursor-arrow pointer-events-none fixed left-0 top-0 z-[100] will-change-transform" style={{ transform: 'translate3d(-100px,-100px,0)' }}>
        <svg
          width="22"
          height="28"
          viewBox="0 0 22 28"
          className={`-ml-[2px] -mt-[2px] block origin-[2px_2px] transition-[transform,opacity] duration-200 ease-[cubic-bezier(.22,1,.36,1)] ${show ? 'opacity-100' : 'opacity-0'} ${
            down ? 'scale-[0.82]' : hover ? 'scale-[1.12] -rotate-[8deg]' : 'scale-100'
          }`}
        >
          {/* halo in the page colour keeps the arrow legible on any surface */}
          <path d={ARROW} className="fill-bg stroke-bg transition-[fill,stroke] duration-300" strokeWidth="4" strokeLinejoin="round" />
          <path d={ARROW} className={`transition-[fill,stroke] duration-200 ${hover ? 'fill-accent stroke-accent' : 'fill-fg stroke-fg'}`} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </div>
      <motion.div style={{ x: sx, y: sy }} className="mr-cursor-tag pointer-events-none fixed left-0 top-0 z-[100]">
        <AnimatePresence>
          {label && show && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6, x: 8, y: 20 }}
              animate={{ opacity: 1, scale: 1, x: 16, y: 26 }}
              exit={{ opacity: 0, scale: 0.6, x: 8, y: 20 }}
              transition={{ type: 'spring', stiffness: 520, damping: 30 }}
              className="absolute left-0 top-0 block origin-top-left whitespace-nowrap rounded-[3px] rounded-tl-none bg-accent px-2 py-1 text-[11.5px] font-medium leading-none text-accent-fg"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}

const bootLines = ['loading speech front-end', 'warming tokenizer · 16k vocab', 'mounting local runtime · mlx', 'hello.']

function Intro({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step < bootLines.length) {
      const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 250 : 300)
      return () => clearTimeout(t)
    }
    const t = setTimeout(onDone, 450)
    return () => clearTimeout(t)
  }, [step, onDone])
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-bg p-6 text-fg md:p-10"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: easeInOut }}
    >
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        <span>Mahesh Reddy — Portfolio</span>
        <span>Hyderabad, IN</span>
      </div>
      <motion.div
        initial={{ fontVariationSettings: "'wdth' 75, 'wght' 300" }}
        animate={{ fontVariationSettings: "'wdth' 125, 'wght' 800" }}
        transition={{ duration: 1.6, ease: easeInOut }}
        className="font-display text-[clamp(120px,24vw,360px)] leading-[0.8]"
      >
        MR<span className="text-accent">.</span>
      </motion.div>
      <div className="font-mono text-[12px] leading-[1.9] text-muted">
        {bootLines.slice(0, step).map((l, i) => (
          <motion.p key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={i === bootLines.length - 1 ? 'text-fg' : ''}>
            <span className="tabular-nums text-accent">[00:00.{String(i * 31).padStart(2, '0')}]</span> {l}
          </motion.p>
        ))}
      </div>
    </motion.div>
  )
}

function Transition({ label, chapter, skip }: { label: string; chapter?: ChapterTranslations; skip: boolean }) {
  return (
    <>
      {!skip && (
        <div className="pointer-events-none fixed inset-0 z-[80] flex">
          {Array.from({ length: 6 }, (_, i) => (
            <motion.span
              key={i}
              className="h-full flex-1 origin-top bg-accent"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ duration: 0.7, ease: easeInOut, delay: 0.3 + i * 0.045 }}
            />
          ))}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-accent-fg"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.25, delay: 0.3 }}
          >
            <span className="vf vf-wide text-[clamp(56px,9vw,140px)] uppercase leading-none">{label}</span>
            {chapter && <ChapterLabels labels={chapter} className="mt-3 justify-center px-4 text-[20px] opacity-80 sm:text-[22px]" />}
          </motion.div>
        </div>
      )}
      <div className="pointer-events-none fixed inset-0 z-[80] flex">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.span
            key={i}
            className="h-full flex-1 origin-bottom bg-accent"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 1 }}
            transition={{ duration: 0.5, ease: easeInOut, delay: i * 0.045 }}
          />
        ))}
      </div>
    </>
  )
}

function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className={`${wrap} grid gap-12 py-20 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Got a voice problem worth solving?</p>
          <a href={`mailto:${profile.email}`} className="group mt-5 inline-block text-[clamp(24px,2.4vw,36px)] leading-tight">
            <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              {profile.email}
            </span>
          </a>
          <div className="mt-8 flex gap-2">
            {[
              { href: profile.links.github, icon: Github, label: 'GitHub' },
              { href: profile.links.linkedin, icon: Linkedin, label: 'LinkedIn' },
              { href: profile.links.blog, icon: Pen, label: 'Blog' },
              { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
            ].map(({ href, icon: I, label }) => (
              <Magnetic key={label} strength={0.35}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid size-11 place-items-center border border-line transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg">
                  <I width={17} height={17} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
        <div className="md:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Index</p>
          <ul className="mt-5 border-t border-line">
            {pages.map((p, i) => (
              <li key={p.path} className="border-b border-line">
                <Link to={p.path} className="group flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5 text-[15px]">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span className="transition-transform duration-500 group-hover:translate-x-2 group-hover:text-accent">{p.label}</span>
                  </span>
                  <ChapterLabels labels={p} className="text-[13px] text-muted transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Hyderabad · IST</p>
          <Clock className="mt-5 block font-mono text-[30px] tabular-nums leading-none" />
          <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping bg-accent opacity-60" />
              <span className="relative inline-flex size-2 bg-accent" />
            </span>
            Open to research collaborations
          </p>
        </div>
      </div>
      <div className="overflow-hidden px-5 md:px-10">
        <p className="vf whitespace-nowrap text-[11.6vw] uppercase leading-[0.78] tracking-[-0.03em]">
          <ProximityText text="Mahesh Reddy" inView stagger={0.04} rest={[88, 700]} peak={[125, 850]} radius={360} />
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:px-10">
        <span>© {new Date().getFullYear()} · Designed & built by hand</span>
        <span lang="te" className="font-te text-[14px] normal-case tracking-normal">మహేష్ రెడ్డి</span>
        <button onClick={() => scrollToTarget(0)} className="transition-colors hover:text-accent">
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}

function PageAnchor() {
  const { hash } = useLocation()
  const hasIntroFinished = useReady()
  useEffect(() => {
    if (!hasIntroFinished || !hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, hasIntroFinished])
  return null
}

export default function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  const [ready, setReady] = useState(false)
  const lenis = useRef<Lenis | null>(null)
  const initialKey = useRef(location.key)
  const isFirst = location.key === initialKey.current
  const page = pageFor(location.pathname)
  const [palette, setPalette] = useState<{ open: boolean; listen: boolean }>({ open: false, listen: false })
  const paletteApi = useMemo(() => ({ open: (o?: { listen?: boolean }) => setPalette({ open: true, listen: !!o?.listen }) }), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((p) => ({ open: !p.open, listen: false }))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!lenis.current) return
    if (palette.open) lenis.current.stop()
    else lenis.current.start()
  }, [palette.open])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ lerp: 0.12, wheelMultiplier: 1, touchMultiplier: 1.2 })
    lenis.current = l
    setLenis(l)
    const tick = ({ timestamp }: { timestamp: number }) => l.raf(timestamp)
    frame.update(tick, true)
    return () => {
      cancelFrame(tick)
      setLenis(null)
      l.destroy()
    }
  }, [])

  useEffect(() => {
    document.title = `${page && page.path !== '/' ? `${page.label} — ` : ''}Mahesh Reddy · AI Researcher & Engineer`
  }, [page])

  const toTop = () => {
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <PaletteContext.Provider value={paletteApi}>
        <AnimatePresence>{!ready && <Intro onDone={() => setReady(true)} />}</AnimatePresence>
        <CommandPalette open={palette.open} listen={palette.listen} onClose={() => setPalette({ open: false, listen: false })} />
        <Guides />
        <Cursor />
        <Header ready={ready} />
        <SideRail ready={ready} />
        <div className="grain pointer-events-none fixed inset-0 z-[70] opacity-[0.035]" />
        <AnimatePresence mode="wait" onExitComplete={toTop}>
          <motion.div key={location.pathname} className="relative z-10">
            <Transition label={page?.label ?? 'Lost'} chapter={page} skip={isFirst} />
            <main>{outlet}</main>
            <PageAnchor />
            <Footer />
          </motion.div>
        </AnimatePresence>
        </PaletteContext.Provider>
      </ReadyContext.Provider>
    </MotionConfig>
  )
}
