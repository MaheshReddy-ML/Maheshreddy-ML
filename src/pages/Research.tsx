import { AnimatePresence, motion, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { NextPage } from '../components/NextPage'
import { PageIntro } from '../components/PageIntro'
import { Paper } from '../components/Paper'
import { Scope } from '../components/Scope'
import { Label, Reveal, ScrollWords, Waveform, ease } from '../components/motion'
import { publications } from '../data'
import { ArrowUpRight, Braces, Layers, Network } from '../icons'
import { wrap } from '../site'

const areas = [
  { icon: 'wave', title: 'Voice agents', body: 'Wake words, streaming speech and tool use — Nova, Jarvis and Emora’s lip-synced avatar.' },
  { icon: Layers, title: 'Local LLMs', body: 'Inference on MLX, llama.cpp and Ollama. Private by default, fast enough to feel natural.' },
  { icon: Network, title: 'Agents & governance', body: 'Orchestration and agentic architectures — deterministic rules where decisions matter.' },
  { icon: Braces, title: 'Behavioural evaluation', body: 'Versioned probes and rubrics to see how models change across checkpoints.' },
] as const

type Pub = (typeof publications)[number]

function Publication({ p, i, open, onToggle, onHover }: { p: Pub; i: number; open: boolean; onToggle: () => void; onHover: (v: boolean) => void }) {
  const [copied, setCopied] = useState(false)
  const cite = `Reddy, M. (${p.year}). ${p.title}. ${p.venue.split(' · ').pop()}.${p.doi ? ` https://doi.org/${p.doi}` : ''}`
  return (
    <Reveal delay={i * 0.06}>
      <div id={p.id} className="scroll-mt-24 border-b border-line" onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)}>
        <button aria-expanded={open} onClick={onToggle} data-cursor={open ? 'Close' : 'Open'} className="group grid w-full grid-cols-[36px_1fr_auto] items-start gap-5 py-9 text-left md:grid-cols-[60px_1fr_90px_auto]">
          <span className="pt-2 font-mono text-[11px] text-muted">0{i + 1}</span>
          <span className={`vf text-[clamp(24px,2.5vw,40px)] leading-[1.08] transition-colors [font-variation-settings:'wdth'_88,'wght'_560] ${open ? 'text-accent' : 'group-hover:text-accent'}`}>{p.title}</span>
          <span className="hidden pt-2 font-mono text-[11px] text-muted md:block">{p.year}</span>
          <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.4, ease }} className="relative mt-1 grid size-9 place-items-center border border-line">
            <span className="absolute h-px w-3.5 bg-current" />
            <span className="absolute h-3.5 w-px bg-current" />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease }} className="overflow-hidden">
              <div className="grid gap-6 pb-10 md:grid-cols-[60px_1fr]">
                <span />
                <div>
                  <p className="max-w-2xl text-[17px] leading-relaxed text-fg/80">{p.note}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span className="border border-line px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">{p.venue}</span>
                    {p.doi && (
                      <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="group flex items-center gap-2 bg-accent px-3 py-1.5 font-mono text-[11px] text-accent-fg">
                        DOI {p.doi}
                        <ArrowUpRight width={13} className="transition-transform group-hover:rotate-45" />
                      </a>
                    )}
                    {p.pdf && (
                      <a href={p.pdf} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-fg px-3 py-1.5 font-mono text-[11px] hover:text-accent">
                        Paper (PDF) <ArrowUpRight width={13} />
                      </a>
                    )}
                    <Link to={`/lab/${p.project}`} className="border border-fg px-3 py-1.5 font-mono text-[11px] hover:text-accent">
                      Project case study
                    </Link>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(cite)
                        setCopied(true)
                        setTimeout(() => setCopied(false), 1800)
                      }}
                      className="relative h-[30px] overflow-hidden border border-fg px-3 font-mono text-[11px] uppercase tracking-[0.14em]"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span key={copied ? 'y' : 'n'} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="block">
                          {copied ? 'Copied ✓' : 'Copy citation'}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

function Publications() {
  const { hash } = useLocation()
  const linkedPublication = publications.findIndex(({ id }) => hash === `#${id}`)
  const [open, setOpen] = useState(Math.max(0, linkedPublication))
  const [hover, setHover] = useState<number | null>(null)
  const x = useSpring(0, { stiffness: 150, damping: 20 })
  const y = useSpring(0, { stiffness: 150, damping: 20 })
  const rotate = useSpring(0, { stiffness: 120, damping: 14 })
  const lastX = useRef(0)
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const shown = hover !== null ? publications[hover] : null
  return (
    <div
      className="relative mt-10 border-t border-line"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const nx = e.clientX - r.left
        // tilt with horizontal velocity, then settle
        rotate.set(Math.max(-10, Math.min(10, (nx - lastX.current) * 0.7)))
        lastX.current = nx
        clearTimeout(settle.current)
        settle.current = setTimeout(() => rotate.set(0), 90)
        x.set(nx)
        y.set(e.clientY - r.top)
      }}
    >
      {publications.map((p, i) => (
        <Publication key={p.title} p={p} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} onHover={(v) => setHover(v ? i : null)} />
      ))}
      <motion.div style={{ x, y, rotate }} className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[220px] lg:block">
        <AnimatePresence>
          {shown && (
            <motion.div key={shown.title} initial={{ opacity: 0, scale: 0.85, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35, ease }} className="-translate-x-[110%] -translate-y-1/2">
              <Paper title={shown.title} venue={shown.venue} year={shown.year} doi={shown.doi} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default function Research() {
  return (
    <>
      <PageIntro
        n="04"
        label="Research"
        title="Research"
        intro="First-author work on local-first language systems — and on how we should measure them when they change."
        scene="research"
        fig="04"
        caption="Working table, papers in progress"
      />

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="04.1">Areas of focus</Label>
          <div className="mt-12 grid border-t border-line sm:grid-cols-2 xl:grid-cols-4">
            {areas.map(({ icon: I, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.9, ease }}
                className={`group border-b border-line py-9 sm:px-6 xl:border-b-0 ${i ? 'xl:border-l' : ''} ${i % 2 ? 'sm:border-l' : ''}`}
              >
                <span className="flex h-8 items-center text-accent">{I === 'wave' ? <Waveform bars={14} className="h-[26px]" /> : <I width={26} height={26} className="transition-transform duration-500 group-hover:rotate-12" />}</span>
                <h3 className="vf mt-14 text-[30px] leading-none [font-variation-settings:'wdth'_85,'wght'_620]">{title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="04.2">Publications</Label>
          <Publications />
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-40`}>
          <Label n="04.3">The open question</Label>
          <ScrollWords
            className="vf mt-14 text-[clamp(34px,4.4vw,70px)] leading-[1.04] [font-variation-settings:'wdth'_88,'wght'_520]"
            text="How does a model's behaviour change between checkpoints — and can we *see* *it* before the people using it do?"
          />
          <Reveal className="mt-16">
            <Scope height={80} label="CH-02 · probe signal" />
          </Reveal>
        </div>
      </section>

      <NextPage to="/lab" label="Lab" n="05" />
    </>
  )
}
