import { ChapterLabels } from '../components/ChapterLabels'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { Flow } from '../components/Flow'
import { Frame } from '../components/Frame'
import { NextPage } from '../components/NextPage'
import { Paper } from '../components/Paper'
import { RepoTimeline } from '../components/RepoTimeline'
import { usePalette } from '../components/palette'
import { Scope } from '../components/Scope'
import { Transcript } from '../components/Transcript'
import { Label, Magnetic, Marquee, Odometer, ProximityText, Reveal, Scramble, ScrollWords, Waveform, ease, useReady } from '../components/motion'
import { experience, projects, publications, publicRepos, skills, type Category } from '../data'
import { ArrowRight, ArrowUpRight, Braces, Layers, Mic, Network } from '../icons'
import { railPages, wrap } from '../site'

const latest = publicRepos.find((repo) => repo.kind === 'case')!
const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

/** A small departures-board of what is actually happening right now. */
function NowBoard() {
  const build = projects.find((project) => project.slug === latest.slug)!
  const rows = [
    { k: 'Now', v: `${experience[0].role} — ${experience[0].org}`, sub: experience[0].period, to: '/work' },
    { k: 'Latest build', v: `${build.name} — ${build.subtitle.toLowerCase()}`, sub: `Last push ${fmtDate(latest.pushed)}`, to: `/lab/${build.slug}` },
    { k: 'Latest paper', v: 'TraceAI — reproducible behavioural analysis of local LLMs', sub: 'Preprint · Zenodo', to: '/research' },
    { k: 'Studying', v: 'B.Tech CSE (AI & Data Science), Parul University', sub: 'Graduating May 2027', to: '/about' },
  ]
  return (
    <div className="border-t border-fg">
      <div className="flex items-center justify-between py-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
        <span>Status board</span>
        <span className="flex items-center gap-2">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping bg-accent opacity-70" />
            <span className="relative inline-flex size-1.5 bg-accent" />
          </span>
          Live
        </span>
      </div>
      {rows.map((r, i) => (
        <Link key={r.k} to={r.to} className="group relative grid grid-cols-[104px_1fr_auto] items-baseline gap-4 overflow-hidden border-t border-line py-3.5">
          <span className="absolute inset-0 origin-left scale-x-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100" />
          <Scramble text={r.k} delay={1.4 + i * 0.15} className="relative font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent" />
          <span className="relative">
            <Scramble text={r.v} delay={1.5 + i * 0.15} className="block text-[15px] leading-snug transition-colors group-hover:text-bg" />
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-bg/60">{r.sub}</span>
          </span>
          <ArrowUpRight width={14} className="relative text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-bg" />
        </Link>
      ))}
    </div>
  )
}

const disciplines: { c: Category; icon: 'wave' | typeof Layers }[] = [
  { c: 'Agents & Voice', icon: 'wave' },
  { c: 'Evaluation', icon: Braces },
  { c: 'Deep Learning', icon: Layers },
  { c: 'Applied ML', icon: Network },
]

function Hero() {
  const ready = useReady()
  const palette = usePalette()
  const show = (d: number) => ({ initial: { opacity: 0, y: 18 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1, ease, delay: d } })
  return (
    <section className={`${wrap} relative flex min-h-[100svh] flex-col pb-10 pt-28`}>
      <div className="grid grid-cols-2 gap-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted md:grid-cols-3">
        <Scramble text="AI Researcher · ML Engineer · LLM Systems" className="text-fg" delay={0.2} />
        <Scramble text="17.38°N · 78.48°E — Hyderabad" delay={0.35} className="hidden md:inline" />
        <motion.span {...show(0.5)} className="flex items-center justify-end gap-2">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping bg-accent opacity-70" />
            <span className="relative inline-flex size-1.5 bg-accent" />
          </span>
          Open to collaborate
        </motion.span>
      </div>

      <h1 className="vf mt-10 text-[clamp(80px,16.5vw,300px)] uppercase leading-[0.78] tracking-[-0.03em] md:mt-14">
        <ProximityText text="Mahesh" delay={0.25} className="block" />
        <span className="flex flex-wrap items-end gap-x-[0.08em]">
          <ProximityText text="Reddy" delay={0.5} />
          <motion.span
            initial={{ scale: 0 }}
            animate={ready ? { scale: 1 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 1.1 }}
            className="mb-[0.1em] inline-block size-[0.16em] bg-accent"
          />
          <motion.span {...show(1.2)} className="mb-[0.12em] ml-auto hidden items-baseline gap-3 text-[clamp(16px,1.6vw,26px)] normal-case tracking-normal text-muted md:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">TE</span>
            <span lang="te" className="font-te">మహేష్ రెడ్డి</span>
          </motion.span>
        </span>
      </h1>

      <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-6">
          <Transcript
            className="space-y-1 text-[clamp(21px,1.9vw,28px)] leading-[1.35]"
            delay={1.1}
            keep={['beyond', 'notebooks']}
            lines={[
              { t: '00:00.00', text: 'I like building projects that go beyond notebooks —' },
              { t: '00:02.74', text: 'from-scratch GPTs, local voice agents, honest model evaluation and docs someone else can actually use.' },
            ]}
          />
          <motion.div {...show(2.4)} className="mt-10 flex flex-wrap gap-3 md:pl-[86px]">
            <Magnetic>
              <Link to="/lab" className="group relative flex items-center gap-3 overflow-hidden bg-accent px-6 py-3.5 text-[15px] font-medium text-accent-fg">
                <span className="absolute inset-0 origin-left scale-x-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100" />
                <span className="relative transition-colors group-hover:text-bg">Explore work</span>
                <ArrowRight width={16} className="relative transition-all group-hover:translate-x-1 group-hover:text-bg" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/about" className="group relative block overflow-hidden border border-fg px-6 py-3.5 text-[15px]">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-y-100" />
                <span className="relative transition-colors group-hover:text-bg">About me</span>
              </Link>
            </Magnetic>
          </motion.div>
          <motion.button {...show(2.6)} onClick={() => palette.open({ listen: true })} className="group mt-6 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-fg md:ml-[86px]">
            <span className="grid size-7 place-items-center border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
              <Mic width={13} height={13} />
            </span>
            Press ⌘K — or just say where to go
          </motion.button>
        </div>
        <motion.div {...show(1.3)} className="md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8">
          <NowBoard />
        </motion.div>
      </div>

      <motion.div {...show(1.8)} className="mt-auto pt-14">
        <Scope height={96} />
        <div className="mt-4 grid grid-cols-2 border-t border-line md:grid-cols-4">
          {disciplines.map(({ c, icon: I }, i) => {
            const list = projects.filter((p) => p.category === c)
            return (
              <Link key={c} to={`/lab?c=${encodeURIComponent(c)}`} className={`group relative overflow-hidden py-5 ${i ? 'md:border-l md:border-line md:pl-5' : ''} ${i % 2 ? 'border-l border-line pl-5' : ''}`}>
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-card transition-transform duration-500 group-hover:scale-y-100" />
                <span className="relative flex items-center justify-between">
                  <span className="text-accent">{I === 'wave' ? <Waveform bars={10} className="h-[20px]" /> : <I width={20} height={20} />}</span>
                  <span className="font-mono text-[10px] text-muted">{String(list.length).padStart(2, '0')} cases</span>
                </span>
                <span className="relative mt-4 block text-[16px] font-medium">{c}</span>
                <span className="relative block truncate font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{list.map((p) => p.name).join(' · ')}</span>
              </Link>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}

function Statement() {
  return (
    <section className="border-t border-line">
      <div className={`${wrap} py-28 lg:py-40`}>
        <Label n="01.1">In short</Label>
        <div className="mt-14 grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <ScrollWords
              className="vf text-[clamp(34px,4.3vw,68px)] leading-[1.04] tracking-[-0.01em] [font-variation-settings:'wdth'_88,'wght'_520]"
              text="My work lives where machine-learning fundamentals meet deep-learning systems, NLP, computer vision, open-source engineering and *human-centred* *AI* *research.*"
            />
            <Reveal className="mt-12">
              <Link to="/about" className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
                <span className="grid size-10 place-items-center border border-fg transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                  <ArrowRight width={16} />
                </span>
                <Scramble trigger="hover" text="More about me" />
              </Link>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Frame scene="home" fig="01.1" caption="The desk — Hyderabad, 17:42 IST" />
          </div>
        </div>
      </div>
    </section>
  )
}

const stats = [
  { v: 2, label: 'Published papers, first author' },
  { v: publicRepos.length, label: 'Public repositories on GitHub' },
  { v: 3, suffix: '+', label: 'Production ML repos, merged PRs' },
  { v: 50, prefix: 'Top ', label: 'Nothing Essential Lab, global' },
]

function Stats() {
  return (
    <section className="border-t border-line">
      <div className={`${wrap} grid grid-cols-2 md:grid-cols-4`}>
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.08} className={`py-12 ${i % 2 ? 'border-l border-line pl-5' : 'pr-5'} ${i === 2 ? 'md:border-l md:border-line md:pl-5' : ''} ${i ? 'md:pl-6' : ''}`}>
            <p className="font-mono text-[10px] text-muted">0{i + 1}</p>
            <p className="vf mt-6 text-[clamp(56px,6.5vw,110px)] [font-variation-settings:'wdth'_80,'wght'_650]">
              <Odometer value={s.v} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mt-4 max-w-[200px] text-[14px] leading-snug text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function WorkRow({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal delay={i * 0.06}>
      <Link to={`/lab/${p.slug}`} data-cursor="Open case" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} className="group block border-b border-line">
        <div className="grid grid-cols-12 items-end gap-4 py-7">
          <span className="col-span-2 pb-3 font-mono text-[11px] text-muted md:col-span-1">0{i + 1}</span>
          <span
            className="vf col-span-10 text-[clamp(44px,7vw,124px)] uppercase leading-[0.82] tracking-[-0.02em] md:col-span-6"
            style={{ fontVariationSettings: open ? "'wdth' 125, 'wght' 760" : "'wdth' 78, 'wght' 600", color: open ? 'var(--accent)' : undefined }}
          >
            {p.name}
          </span>
          <span className="col-span-3 hidden pb-3 text-[15px] text-muted md:block">{p.subtitle}</span>
          <span className="col-span-2 hidden items-center justify-end gap-2 pb-3 font-mono text-[11px] text-muted md:flex">
            {p.year}
            <ArrowUpRight width={16} className="transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent" />
          </span>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="hidden overflow-hidden md:block">
              <div className="grid grid-cols-12 gap-4 pb-10">
                <div className="col-span-10 col-start-2">
                  <Flow steps={p.pipeline} compact />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>
    </Reveal>
  )
}

function Selected() {
  return (
    <section className="border-t border-line">
      <div className={`${wrap} py-28 lg:py-36`}>
        <Label n="01.2">Selected from the lab</Label>
        <div className="mt-12 border-t border-line">
          {projects.filter((p) => p.featured).map((p, i) => (
            <WorkRow key={p.slug} p={p} i={i} />
          ))}
        </div>
        <Reveal className="mt-10 flex justify-end">
          <Link to="/lab" className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
            <Scramble trigger="hover" text={`All ${projects.length} case studies`} />
            <span className="grid size-10 place-items-center border border-fg transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
              <ArrowRight width={16} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function SkillsTape() {
  const all = skills.flatMap((s) => s.items)
  return (
    <section className="space-y-3 overflow-hidden border-t border-line py-12">
      <Marquee speed={60}>
        {all.map((s) => (
          <span key={s} className="vf vf-cond flex items-center gap-8 pr-8 text-[clamp(36px,4.5vw,72px)] uppercase leading-none">
            {s} <span className="inline-block size-[0.18em] bg-accent" />
          </span>
        ))}
      </Marquee>
      <Marquee speed={70} reverse>
        {[...all].reverse().map((s) => (
          <span key={s} className="flex items-center gap-6 pr-6 font-mono text-[12px] uppercase tracking-[0.22em] text-muted">
            {s} <span>/</span>
          </span>
        ))}
      </Marquee>
    </section>
  )
}

function ShippingLog() {
  return (
    <section className="border-t border-line">
      <div className={`${wrap} py-28 lg:py-36`}>
        <Label n="01.3">Shipping log</Label>
        <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
          <h2 className="vf text-[clamp(44px,5.5vw,92px)] uppercase leading-[0.85] tracking-[-0.02em] md:col-span-7">
            <ProximityText inView text="Learning in the open" rest={[80, 640]} />
          </h2>
          <Reveal className="md:col-span-4 md:col-start-9">
            <p className="text-[16px] leading-relaxed text-muted">
              {publicRepos.length} public repositories, from my first rent predictor to Tensor Harness Lab. The timeline also includes past contributions, placed by their last push.
            </p>
          </Reveal>
        </div>
        <div className="mt-16">
          <RepoTimeline compact />
        </div>
        <Reveal className="mt-10 flex justify-end">
          <Link to="/repositories" className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
            <Scramble trigger="hover" text="Every repository" />
            <span className="grid size-10 place-items-center border border-fg transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
              <ArrowRight width={16} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function LatestResearch() {
  const p = publications[0]
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-9, 6])
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [4, -3])
  return (
    <section className="overflow-hidden border-t border-line">
      <div className={`${wrap} py-28 lg:py-36`}>
        <Label n="01.4">Latest research</Label>
        <div ref={ref} className="mt-14 grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="vf text-[clamp(44px,5.5vw,92px)] uppercase leading-[0.85] tracking-[-0.02em] [font-variation-settings:'wdth'_80,'wght'_640]">
              <ProximityText inView text="Watching models change" rest={[80, 640]} />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted">{p.note}</p>
              <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="group mt-8 inline-flex items-center gap-2 border-b border-fg pb-1 text-[15px] transition-colors hover:border-accent hover:text-accent">
                {p.venue} · DOI {p.doi}
                <ArrowUpRight width={15} className="transition-transform group-hover:rotate-45" />
              </a>
            </Reveal>
          </div>
          <div className="relative md:col-span-5 md:col-start-8">
            <motion.div style={{ rotate: rotate2 }} className="absolute inset-0 translate-x-6 translate-y-6">
              <Paper title={publications[1].title} venue={publications[1].venue} year={publications[1].year} doi={publications[1].doi} />
            </motion.div>
            <motion.a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" data-cursor="Read paper" style={{ rotate, y }} className="relative block">
              <Paper title={p.title} venue={p.venue} year={p.year} doi={p.doi} />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Chapters() {
  return (
    <section className="border-t border-line">
      <div className={`${wrap} pb-10 pt-28`}>
        <Label n="01.5">Six chapters</Label>
      </div>
      <div className="grid grid-cols-2 border-t border-line md:grid-cols-6">
        {railPages.map((p, i) => (
          <Link key={p.path} to={p.path} data-cursor={p.label} className="group relative flex h-[38vh] flex-col justify-between overflow-hidden border-b border-r border-line p-5 md:h-[56vh] md:border-b-0 md:border-r-0">
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-y-100" />
            <span className="relative flex justify-between font-mono text-[10.5px] text-muted transition-colors group-hover:text-accent-fg">
              <span>{p.n}</span>
              <span>/06</span>
            </span>
            <motion.div initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.9, ease }} className="relative">
              <p className="vf vf-cond group-hover:vf-wide text-[clamp(30px,2.9vw,52px)] uppercase leading-none transition-colors group-hover:text-accent-fg">{p.label}</p>
              <ChapterLabels labels={p} className="mt-2 text-[15px] text-muted transition-colors group-hover:text-accent-fg/80" />
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Stats />
      <Selected />
      <SkillsTape />
      <ShippingLog />
      <LatestResearch />
      <Chapters />
      <NextPage to="/about" label="About" n="02" />
    </>
  )
}
