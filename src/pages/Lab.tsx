import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Flow } from '../components/Flow'
import { NextPage } from '../components/NextPage'
import { PageIntro } from '../components/PageIntro'
import { Label, Reveal, Scramble, ease, useMedia } from '../components/motion'
import { scrollToTarget } from '../components/scroll'
import { projects, repoUrl, repos, type Category, type Project } from '../data'
import { ArrowRight, ArrowUpRight } from '../icons'
import { wrap } from '../site'

function Card({ p, i, vertical = false, className = '' }: { p: Project; i: number; vertical?: boolean; className?: string }) {
  return (
    <Link to={`/lab/${p.slug}`} data-cursor="Open case" className={`group relative flex flex-col border border-fg/25 bg-bg p-7 transition-colors duration-500 hover:border-accent md:p-9 ${className}`}>
      <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
        <span>
          <span className="text-accent">{String(i + 1).padStart(2, '0')}</span> · {p.category}
        </span>
        <span>{p.year}</span>
      </div>
      <h3 className="vf vf-cond group-hover:vf-wide mt-10 text-[clamp(52px,5.4vw,96px)] uppercase leading-[0.8] tracking-[-0.02em] transition-colors group-hover:text-accent">{p.name}</h3>
      <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-fg/75">{p.blurb}</p>
      <div className="mt-auto pt-10">
        <Flow steps={p.pipeline} direction={vertical ? 'vertical' : 'horizontal'} compact />
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">{p.stack.slice(0, 3).join(' · ')}</span>
        <span className="grid size-9 place-items-center border border-fg transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
          <ArrowUpRight width={15} />
        </span>
      </div>
    </Link>
  )
}

function Gallery() {
  const desktop = useMedia('(min-width: 768px)')
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  useLayoutEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [desktop])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  if (!desktop)
    return (
      <section className={`${wrap} space-y-5 border-t border-line py-20`}>
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <Card p={p} i={i} vertical className="min-h-[560px]" />
          </Reveal>
        ))}
      </section>
    )

  return (
    <section ref={ref} style={{ height: `calc(100vh + ${dist}px)` }} className="relative border-t border-line">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <div className={`${wrap} mb-8 flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted`}>
          <span className="text-accent">§ 05.1</span>
          <Scramble text="The bench — scroll to travel" />
          <span className="relative h-px flex-1 bg-line">
            <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-accent" />
          </span>
          <span>{String(projects.length).padStart(2, '0')} systems</span>
        </div>
        <motion.div ref={track} style={{ x }} className="flex w-max gap-5 pl-10 pr-[8vw] xl:pl-[calc(16.6667vw+28px)]">
          {projects.map((p, i) => (
            <Card key={p.slug} p={p} i={i} className="h-[68vh] min-h-[540px] w-[min(68vw,580px)]" />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const filters: ('All' | Category)[] = ['All', 'Agents & Voice', 'Evaluation', 'Deep Learning', 'Applied ML']

function Index() {
  const [params, setParams] = useSearchParams()
  const filter = (filters.find((f) => f === params.get('c')) ?? 'All') as 'All' | Category
  const setFilter = (f: 'All' | Category) => setParams(f === 'All' ? {} : { c: f }, { replace: true, preventScrollReset: true })
  const list = projects.filter((p) => filter === 'All' || p.category === filter)
  // arriving from a discipline link: glide down to the filtered index
  useEffect(() => {
    if (!params.get('c')) return
    const t = setTimeout(() => {
      const el = document.getElementById('index')
      if (el) scrollToTarget(el, { offset: -70 })
    }, 1100)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <section id="index" className="border-t border-line">
      <div className={`${wrap} py-28 lg:py-36`}>
        <Label n="05.2">Index</Label>
        <div className="mt-10 flex flex-wrap gap-1">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${filter === f ? 'text-accent-fg' : 'text-muted hover:text-fg'}`}>
              {filter === f && <motion.span layoutId="lab-filter" className="absolute inset-0 bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="relative">
                {f} <span className="opacity-60">{f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}</span>
              </span>
            </button>
          ))}
        </div>
        <motion.div layout className="mt-8 border-t border-line">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.45, ease }}>
                <Link to={`/lab/${p.slug}`} data-cursor="Open case" className="group relative grid grid-cols-12 items-baseline gap-4 overflow-hidden border-b border-line py-5">
                  <span className="absolute inset-0 origin-left scale-x-0 bg-card transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100" />
                  <span className="relative col-span-2 font-mono text-[11px] text-muted md:col-span-1">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
                  <span className="relative col-span-10 text-[20px] font-medium transition-transform duration-500 group-hover:translate-x-2 md:col-span-3">{p.name}</span>
                  <span className="relative col-span-5 hidden text-[15px] text-muted md:block">{p.subtitle}</span>
                  <span className="relative col-span-2 hidden font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted md:block">{p.category}</span>
                  <span className="relative col-span-1 hidden justify-end md:flex">
                    <ArrowRight width={16} className="-translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Archive() {
  const studies = repos.filter((r) => r.kind === 'study')
  return (
    <section className="border-t border-line">
      <div className={`${wrap} py-28 lg:py-36`}>
        <Label n="05.3">Studies & experiments</Label>
        <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted">
          Smaller builds where the fundamentals got learned the hard way — algorithms from scratch, pre-transformer NLP and competition notebooks.
        </p>
        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {studies.map((r, i) => (
            <motion.a
              key={r.name}
              href={repoUrl(r.name)}
              target="_blank"
              rel="noreferrer"
              data-cursor="GitHub"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease, delay: (i % 4) * 0.07 }}
              className="group relative flex min-h-[230px] flex-col overflow-hidden bg-bg p-6"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg transition-transform duration-600 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-y-100" />
              <span className="relative flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-bg/60">
                <span className="text-accent">{r.topic}</span>
                <span>{r.pushed.slice(0, 7)}</span>
              </span>
              <span className="relative mt-8 break-words font-mono text-[15px] leading-snug transition-colors group-hover:text-bg">{r.name}</span>
              <span className="relative mt-3 text-[14px] leading-relaxed text-muted transition-colors group-hover:text-bg/70">{r.desc}</span>
              <ArrowUpRight width={16} className="relative mt-auto pt-4 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-bg" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Lab() {
  return (
    <>
      <PageIntro
        n="05"
        label="Lab"
        title="Lab"
        intro={`${projects.length} systems built end to end — from a hand-written tokenizer to a voice agent that researches, designs and writes back.`}
        scene="lab"
        fig="05"
        caption="The bench — mic, mini, monitors"
      />
      <Gallery />
      <Index />
      <Archive />
      <NextPage to="/repositories" label="Repos" n="R" />
    </>
  )
}
