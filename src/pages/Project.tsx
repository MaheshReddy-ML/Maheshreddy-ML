import { motion } from 'motion/react'
import { Link, useParams } from 'react-router'
import { Flow } from '../components/Flow'
import { NextPage } from '../components/NextPage'
import { PageIntro } from '../components/PageIntro'
import { Terminal, type TermLine } from '../components/Terminal'
import { Label, Magnetic, Odometer, Reveal, ScrollWords, ease } from '../components/motion'
import { projects, publications } from '../data'
import { getStudy } from '../data/studies'
import { Architecture, ScalingExample } from '../components/StudyEvidence'
import { ArrowRight, ArrowUpRight, Github } from '../icons'
import { wrap } from '../site'
import NotFound from './NotFound'

export default function Project() {
  const { slug } = useParams()
  const idx = projects.findIndex((p) => p.slug === slug)
  if (idx < 0) return <NotFound />
  const p = projects[idx]
  const study = getStudy(p.slug)
  const pdf = publications.find((publication) => publication.project === p.slug)?.pdf
  const next = projects[(idx + 1) % projects.length]
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  // section letters shift when the optional "Run it / Talk to it" block is present
  const extra = Number(Boolean(p.quickstart)) + Number(Boolean(p.prompts))
  const letter = (n: number) => String.fromCharCode(65 + n)

  const aside = (
    <div className="border-t border-fg">
      {[
        ['Year', p.year],
        ['Category', p.category],
        ['Focus', p.tag],
        ['Stack', `${p.stack.length} tools`],
      ].map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between border-b border-line py-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">{k}</span>
          <span className="text-[15px]">{v}</span>
        </div>
      ))}
      <div className="mt-6 flex flex-wrap gap-2">
        <Magnetic>
          <a href={p.repo} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-accent px-5 py-3 text-[14px] font-medium text-accent-fg">
            <Github width={16} /> Repository
          </a>
        </Magnetic>
        <Link to={`/repositories/${encodeURIComponent(p.repo.slice(p.repo.lastIndexOf('/') + 1))}`} className="flex items-center gap-2 border border-line px-5 py-3 text-[14px] hover:border-accent">
          README &amp; activity
        </Link>
        {pdf && (
          <a href={pdf} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-line px-5 py-3 text-[14px] hover:border-accent">
            Paper (PDF) <ArrowUpRight width={14} />
          </a>
        )}
        {p.live && (
          <Magnetic>
            <a href={p.live} target="_blank" rel="noreferrer" className="group flex items-center gap-2 border border-fg px-5 py-3 text-[14px] transition-colors hover:bg-fg hover:text-bg">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping bg-accent opacity-70" />
                <span className="relative inline-flex size-1.5 bg-accent" />
              </span>
              Live app <ArrowUpRight width={14} className="transition-transform group-hover:rotate-45" />
            </a>
          </Magnetic>
        )}
        {p.doi && (
          <Magnetic>
            <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="group flex items-center gap-2 border border-fg px-5 py-3 text-[14px] transition-colors hover:bg-fg hover:text-bg">
              Read the paper <ArrowUpRight width={14} className="transition-transform group-hover:rotate-45" />
            </a>
          </Magnetic>
        )}
      </div>
    </div>
  )

  return (
    <>
      <PageIntro n={`05.${idx + 1}`} meta={`Lab — case ${String(idx + 1).padStart(2, '0')} of ${String(projects.length).padStart(2, '0')}`} label={p.tag} title={p.name} intro={p.subtitle} aside={aside} />

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="A">Overview</Label>
          <div className="mt-14 grid gap-12 md:grid-cols-12">
            <ScrollWords className="vf text-[clamp(28px,3.2vw,50px)] leading-[1.1] [font-variation-settings:'wdth'_90,'wght'_500] md:col-span-8" text={p.overview[0]} />
            <Reveal className="md:col-span-4">
              <p className="text-[17px] leading-relaxed text-muted">{p.overview[1]}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} grid md:grid-cols-3`}>
          {p.facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.1} className={`border-b border-line py-14 md:border-b-0 ${i ? 'md:border-l md:border-line md:pl-8' : ''}`}>
              <p className="font-mono text-[10px] text-muted">0{i + 1}</p>
              <p className="vf mt-6 text-[clamp(52px,5.6vw,96px)] leading-none [font-variation-settings:'wdth'_80,'wght'_650]">
                {f.value !== undefined ? <Odometer value={f.value} decimals={f.decimals} suffix={f.suffix} /> : f.text}
              </p>
              <p className="mt-4 max-w-[260px] text-[15px] text-muted">{f.label}</p>
            </Reveal>
          ))}
        </div>
      </section>


      {(p.quickstart || p.prompts) && (
        <section className="border-t border-line">
          <div className={`${wrap} grid gap-16 py-28 md:grid-cols-12 lg:py-36`}>
            {p.quickstart && (
              <div className={p.prompts ? 'md:col-span-6' : 'md:col-span-8'}>
                <Label n="B">Run it</Label>
                <Reveal className="mt-8">
                  <Terminal
                    title={`~/${p.repo.split('/').pop()} — zsh`}
                    lines={p.quickstart.flatMap((q): TermLine[] => [{ cmd: q.cmd }, ...(q.out ?? []).map((o) => ({ out: o }))])}
                    minH={200}
                  />
                  <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Commands from the project README</p>
                </Reveal>
              </div>
            )}
            {p.prompts && (
              <div className="md:col-span-5 md:col-start-8">
                <Label n={p.quickstart ? "C" : "B"}>Talk to it</Label>
                <ul className="mt-8 border-t border-line">
                  {p.prompts.map(([say, does], i) => (
                    <Reveal key={say} delay={i * 0.08}>
                      <li className="group border-b border-line py-5">
                        <p className="relative isolate w-fit text-[19px] leading-snug">
                          <span className="absolute -inset-x-1 bottom-[0.1em] -z-10 h-[0.35em] origin-left scale-x-0 bg-hi transition-transform duration-500 group-hover:scale-x-100" />
                          {say}
                        </p>
                        <p className="mt-2 grid grid-cols-[18px_1fr] text-[14.5px] leading-relaxed text-muted">
                          <span className="text-accent">→</span>
                          {does}
                        </p>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n={letter(1 + extra)}>Signal path</Label>
          <div className="mt-16">
            {study ? <Architecture key={study.slug} steps={study.steps} /> : <Flow steps={p.pipeline} />}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} grid gap-16 py-28 md:grid-cols-12 lg:py-36`}>
          <div className="md:col-span-7">
            <Label n={letter(2 + extra)}>Highlights</Label>
            <ul className="mt-8 border-t border-line">
              {p.highlights.map((h, i) => (
                <Reveal key={h} delay={i * 0.07}>
                  <li className="group grid grid-cols-[48px_1fr] border-b border-line py-5 text-[17px] leading-relaxed">
                    <span className="pt-1 font-mono text-[11px] text-accent">0{i + 1}</span>
                    <span className="transition-transform duration-500 group-hover:translate-x-2">{h}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Label n={letter(3 + extra)}>Built with</Label>
            <div className="mt-8 flex flex-wrap gap-2">
              {p.stack.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease }}
                  className="border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {study && (
        <section className="border-t border-line">
          <div className={`${wrap} grid gap-10 py-20 md:grid-cols-2`}>
            {study.slug === 'logistic-regression' && <ScalingExample />}
            <div className={study.slug === 'logistic-regression' ? undefined : 'md:col-span-2'}>
              <h2 className="vf text-[32px]">Reading the evidence</h2>
              <dl className="my-5 grid gap-3">
                {study.evidence.map(({ value, label }) => (
                  <div key={label} className="flex flex-wrap gap-2">
                    <dt className="font-semibold">{value}</dt><dd>{label}</dd>
                  </div>
                ))}
              </dl>
              <p className="max-w-2xl text-muted">{study.limits}</p>
              {study.slug !== 'logistic-regression' && (
                <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 text-muted">
                  {study.observations.map((observation) => <li key={observation}>{observation}</li>)}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className={`${wrap} flex items-center justify-between gap-6 py-8`}>
          <Link to={`/lab/${prev.slug}`} className="group flex items-center gap-3 text-muted transition-colors hover:text-fg">
            <ArrowRight width={16} className="rotate-180 transition-transform group-hover:-translate-x-1" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Prev — {prev.name}</span>
          </Link>
          <Link to="/lab" className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent">
            All projects
          </Link>
        </div>
      </section>

      <NextPage to={`/lab/${next.slug}`} label={next.name} n={`05.${((idx + 1) % projects.length) + 1}`} />
    </>
  )
}
