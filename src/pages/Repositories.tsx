import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { NextPage } from '../components/NextPage'
import { PageIntro } from '../components/PageIntro'
import { RepoTimeline } from '../components/RepoTimeline'
import { Terminal, type TermLine } from '../components/Terminal'
import { Label, Odometer, Reveal, ease } from '../components/motion'
import { contributions, profile, publicRepos, repos, repoUrl, type Repo } from '../data'
import { ArrowRight, ArrowUpRight, Github } from '../icons'
import { wrap } from '../site'

const recent = publicRepos.slice(0, 5)
const script: TermLine[] = [
  { cmd: 'gh repo list MaheshReddy-ML --limit 5' },
  ...recent.map((r) => ({ out: `${r.name.padEnd(18).slice(0, 18)} ${r.desc.slice(0, 34).toLowerCase()}` })),
  { cmd: 'git clone https://github.com/MaheshReddy-ML/tensor-harness-lab' },
  { out: "Cloning into 'tensor-harness-lab'... done." },
]

const kinds: { k: 'all' | Repo['kind']; label: string }[] = [
  { k: 'all', label: 'All' },
  { k: 'case', label: 'Case studies' },
  { k: 'study', label: 'Studies' },
  { k: 'fork', label: 'Past forks' },
]
const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })

function Table() {
  const [kind, setKind] = useState<'all' | Repo['kind']>('all')
  const list = repos.filter((r) => kind === 'all' || r.kind === kind || (kind === 'study' && r.kind === 'wip'))
  return (
    <>
      <div className="mt-10 flex flex-wrap gap-1">
        {kinds.map(({ k, label }) => (
          <button key={k} onClick={() => setKind(k)} className={`relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${kind === k ? 'text-accent-fg' : 'text-muted hover:text-fg'}`}>
            {kind === k && <motion.span layoutId="repo-kind" className="absolute inset-0 bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="relative">
              {label} <span className="opacity-60">{k === 'all' ? repos.length : repos.filter((r) => r.kind === k || (k === 'study' && r.kind === 'wip')).length}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-6 hidden grid-cols-12 gap-4 border-t border-fg py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted md:grid">
        <span className="col-span-4">Repository</span>
        <span className="col-span-5">About</span>
        <span className="col-span-1">Lang</span>
        <span className="col-span-2 text-right">Last push</span>
      </div>
      <motion.div layout className="border-t border-line md:border-t-0">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((r) => {
            const inner = (
              <>
                <span className="absolute inset-0 origin-left scale-x-0 bg-fg transition-transform duration-600 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100" />
                <span className="relative flex items-center gap-2 font-mono text-[15px] transition-colors group-hover:text-bg md:col-span-4">
                  <span className="truncate">{r.name}</span>
                  {r.kind === 'case' && <span className="shrink-0 bg-accent px-1.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-accent-fg">case</span>}
                  {r.kind === 'fork' && <span className="shrink-0 border border-current px-1.5 py-0.5 text-[9px] uppercase tracking-[0.14em] opacity-60">past fork</span>}
                  {r.stars ? <span className="shrink-0 text-[11px] text-muted group-hover:text-bg/60">★ {r.stars}</span> : null}
                </span>
                <span className="relative text-[14.5px] text-muted transition-colors group-hover:text-bg/70 md:col-span-5">{r.desc}</span>
                <span className="relative font-mono text-[11px] text-muted transition-colors group-hover:text-bg/70 md:col-span-1">{r.lang ?? '—'}</span>
                <span className="relative flex items-center justify-between gap-3 font-mono text-[11px] tabular-nums text-muted transition-colors group-hover:text-bg md:col-span-2 md:justify-end">
                  {fmt(r.pushed)}
                  {r.slug ? <ArrowRight width={14} /> : <ArrowUpRight width={14} className="transition-transform group-hover:rotate-45" />}
                </span>
              </>
            )
            const cls = 'group relative grid items-baseline gap-1 overflow-hidden border-b border-line py-4 md:grid-cols-12 md:gap-4'
            return (
              <motion.div key={r.name} layout initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.4, ease }}>
                {r.slug ? (
                  <Link to={`/lab/${r.slug}`} data-cursor="Case study" className={cls}>
                    {inner}
                  </Link>
                ) : r.kind === 'fork' ? (
                  <a href={repoUrl(r.name)} target="_blank" rel="noreferrer" data-cursor="Merged PR" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link to={`/repositories/${encodeURIComponent(r.name)}`} data-cursor="Repository" className={cls}>
                    {inner}
                  </Link>
                )}
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </>
  )
}

export default function Repositories() {
  return (
    <>
      <PageIntro
        n="R"
        meta="Appendix to chapter 05"
        label="Repositories"
        title="Repos"
        intro={`${publicRepos.length} public repositories and ${contributions.length} past contributions. Most of what I build ships as source — clone it, break it, tell me what you find.`}
        aside={<Terminal lines={script} minH={270} />}
        asideClass="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8"
      >
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="group mt-8 inline-flex items-center gap-2 border-b border-fg pb-1 text-[15px] transition-colors hover:border-accent hover:text-accent">
          <Github width={16} /> github.com/MaheshReddy-ML <ArrowUpRight width={14} className="transition-transform group-hover:rotate-45" />
        </a>
      </PageIntro>

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="R.1">Shipping log</Label>
          <div className="mt-16">
            <RepoTimeline />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="R.2">Every repository</Label>
          <Table />
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} grid gap-12 py-28 md:grid-cols-12 lg:py-36`}>
          <div className="md:col-span-7">
            <Label n="R.3">Open-source contributions</Label>
            <Reveal>
              <h3 className="vf mt-10 text-[clamp(40px,4.8vw,80px)] uppercase leading-[0.86] tracking-[-0.02em] [font-variation-settings:'wdth'_80,'wght'_640]">GSSoC'26 · GirlScript Foundation</h3>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">
                Selected contributor. Merged pull requests across production ML repositories — preprocessing modules, training pipelines and classification systems, through code review and issue tracking.
              </p>
            </Reveal>
            <div className="mt-10 border-t border-line">
              {contributions.map((c, i) => (
                <Reveal key={c.pr} delay={i * 0.08}>
                  <a href={`https://github.com/${c.repo}/pull/${c.pr.slice(1)}`} target="_blank" rel="noreferrer" data-cursor="GitHub" className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 sm:grid-cols-[72px_1fr_auto] sm:gap-4 border-b border-line py-5">
                    <span className="font-mono text-[13px] text-accent">PR {c.pr}</span>
                    <span>
                      <span className="block font-mono text-[14px] [overflow-wrap:anywhere] transition-colors group-hover:text-accent">{c.repo}</span>
                      <span className="mt-1 block text-[14.5px] text-muted">{c.what}</span>
                    </span>
                    <span className={`px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${c.status === 'Merged' ? 'bg-hi text-[#0d0e10]' : 'border border-line text-muted'}`}>{c.status}</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
            <div className="border border-fg p-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">Production repos, merged PRs</p>
              <p className="vf mt-4 text-[96px] leading-none [font-variation-settings:'wdth'_80,'wght'_700]">
                <Odometer value={3} suffix="+" />
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <span className="text-[15px]">Pull Shark</span>
                <motion.span
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease, delay: 0.5 }}
                  className="bg-hi px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0d0e10]"
                >
                  GitHub achievement
                </motion.span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <NextPage to="/contact" label="Contact" n="06" />
    </>
  )
}
