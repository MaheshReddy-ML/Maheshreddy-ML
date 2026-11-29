import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { NextPage } from '../components/NextPage'
import { PageIntro } from '../components/PageIntro'
import { Label, ProximityText, ease } from '../components/motion'
import { experience } from '../data'
import { Braces, Github, Layers, Network } from '../icons'
import { wrap } from '../site'

const capabilities = [
  { icon: Network, title: 'Framework research', body: 'Comparative evaluations of emerging AI frameworks — architecture, capability and production fit.' },
  { icon: Layers, title: 'LLM systems', body: 'Semantic layers, ontology generation, orchestration and agentic architectures.' },
  { icon: Braces, title: 'Data engineering', body: 'ETL pipelines, orchestration workflows and AI-powered analytics integrations.' },
  { icon: Github, title: 'Open source', body: 'Merged contributions across production ML repositories, reviewed and shipped.' },
]

function Card({ e, i, n, progress }: { e: (typeof experience)[number]; i: number; n: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.045])
  const dim = useTransform(progress, [i / n, (i + 1) / n], [0, i < n - 1 ? 0.5 : 0])
  return (
    <div className="sticky flex h-[88vh] items-start" style={{ top: 96 + i * 30 }}>
      <motion.article style={{ scale, transformOrigin: 'top center' }} className="relative grid w-full gap-10 overflow-hidden border border-fg/25 bg-bg p-7 md:min-h-[62vh] md:grid-cols-12 md:p-12">
        <div className="flex flex-col md:col-span-6">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span>
              <span className="text-accent">0{i + 1}</span> / 0{n}
            </span>
            <span className="text-fg">{e.period}</span>
          </div>
          <h3 className="vf mt-10 text-[clamp(40px,5vw,84px)] uppercase leading-[0.86] tracking-[-0.02em] [font-variation-settings:'wdth'_80,'wght'_640]">{e.role}</h3>
          <p className="mt-4 text-[17px] text-muted">{e.org}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-10">
            {e.tags.map((t, ti) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + ti * 0.05, duration: 0.5, ease }}
                className="border border-line px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </div>
        <ul className="space-y-5 border-t border-line pt-8 text-[17px] leading-relaxed md:col-span-5 md:col-start-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          {e.points.map((p, pi) => (
            <motion.li
              key={p}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + pi * 0.1, duration: 0.8, ease }}
              className="grid grid-cols-[28px_1fr]"
            >
              <span className="pt-[6px] font-mono text-[10px] text-accent">{String.fromCharCode(97 + pi)}.</span>
              <span className="text-fg/85">{p}</span>
            </motion.li>
          ))}
        </ul>
        <motion.span style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-bg" />
      </motion.article>
    </div>
  )
}

function Stack() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <div ref={ref} className="relative mt-10">
      {experience.map((e, i) => (
        <Card key={e.role} e={e} i={i} n={experience.length} progress={scrollYProgress} />
      ))}
    </div>
  )
}

export default function Work() {
  return (
    <>
      <PageIntro
        n="03"
        label="Work"
        title="Work"
        intro="Applied AI research at GYT Workz, open-source ML through GSSoC'26, and a degree in AI & Data Science along the way."
        scene="work"
        fig="03"
        caption="Pipelines, after dark"
      />

      <section className="border-t border-line">
        <div className={`${wrap} pt-28`}>
          <div id="journey" className="scroll-mt-24"><Label n="03.1">Timeline</Label></div>
          <Stack />
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="03.2">What I bring</Label>
          <h2 className="vf mt-12 max-w-5xl text-[clamp(44px,6vw,104px)] uppercase leading-[0.84] tracking-[-0.02em]">
            <ProximityText inView text="Question to running system" rest={[80, 620]} />
          </h2>
          <div className="mt-16 grid border-t border-line sm:grid-cols-2 xl:grid-cols-4">
            {capabilities.map(({ icon: I, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.9, ease }}
                className={`group relative overflow-hidden border-b border-line py-9 sm:px-6 xl:border-b-0 ${i ? 'xl:border-l' : ''} ${i % 2 ? 'sm:border-l' : ''}`}
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-y-100" />
                <div className="relative transition-colors duration-500 group-hover:text-bg">
                  <div className="flex items-center justify-between">
                    <I width={26} height={26} className="text-accent" />
                    <span className="font-mono text-[10.5px] opacity-60">0{i + 1}</span>
                  </div>
                  <h3 className="vf mt-16 text-[30px] leading-none [font-variation-settings:'wdth'_85,'wght'_620]">{title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed opacity-70">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NextPage to="/research" label="Research" n="04" />
    </>
  )
}
