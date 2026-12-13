import { motion } from 'motion/react'
import { NextPage } from '../components/NextPage'
import { PageIntro } from '../components/PageIntro'
import { Label, Odometer, Reveal, Rule, ScrollWords, ease } from '../components/motion'
import { experience, modes, profile, skills } from '../data'
import { ArrowUpRight, Github, Linkedin, Pen } from '../icons'
import { wrap } from '../site'

const principles = [
  { title: 'Local-first', body: 'If it can run on your own machine, it should. Emora, TraceAI and SentinelAI all keep inference on-device — no keys, no data leaving home.' },
  { title: 'Measured', body: 'Behaviour is evidence, not vibes. Deterministic rubrics, versioned probes and bootstrap intervals over one headline score.' },
  { title: 'Traceable', body: 'Every decision should point back to why. Language models understand; versioned rules decide — and both leave a trail.' },
]

function Principle({ p, i }: { p: (typeof principles)[number]; i: number }) {
  return (
    <Reveal delay={i * 0.08}>
      <div className="group grid gap-4 border-b border-line py-10 md:grid-cols-12 md:items-baseline">
        <span className="font-mono text-[11px] text-muted md:col-span-1">0{i + 1}</span>
        <h3 className="vf vf-cond group-hover:vf-wide text-[clamp(48px,6.5vw,112px)] uppercase leading-[0.82] tracking-[-0.02em] transition-colors group-hover:text-accent md:col-span-6">{p.title}</h3>
        <p className="max-w-md text-[16px] leading-relaxed text-muted md:col-span-5">{p.body}</p>
      </div>
    </Reveal>
  )
}

export default function About() {
  const edu = experience[2]
  return (
    <>
      <PageIntro
        n="02"
        label="About"
        title="About"
        intro="Researcher, engineer and perpetual tinkerer from Hyderabad — working where language models meet real people."
        scene="about"
        fig="02"
        caption="Reading corner, late afternoon"
      />

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-40`}>
          <Label n="02.1">Story</Label>
          <ScrollWords
            className="vf mt-14 max-w-6xl text-[clamp(32px,4.2vw,66px)] leading-[1.05] [font-variation-settings:'wdth'_88,'wght'_520]"
            text="I'm finishing a B.Tech in AI & Data Science, researching AI frameworks at GYT Workz, and building systems that *listen,* *remember* *carefully,* and stay *honest* about how they change."
          />
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} grid gap-16 py-28 md:grid-cols-12 lg:py-36`}>
          <div className="space-y-7 text-[18px] leading-[1.7] text-fg/85 md:col-span-6">
            <Label n="02.2">Background</Label>
            <Reveal>
              <p className="pt-6">
                I like building projects that go beyond notebooks — from-scratch GPTs, clean data pipelines, model evaluation, deployed APIs and
                documentation someone else can actually use. I build voice agents like Nova and Jarvis. With TraceAI and Tensor Harness Lab, I test what changes when I swap a model checkpoint or shorten its context.
                I'm first author on two published papers, and nearly everything I build ships as open source.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                At <span className="text-fg">GYT Workz</span> I research and evaluate emerging AI frameworks — semantic layers, ontology generation, LLM orchestration
                and agentic architectures — and build the data pipelines that feed them. Before that, GSSoC'26 had me shipping merged pull requests across
                production ML repositories.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { href: profile.links.resume, icon: ArrowUpRight, label: 'Résumé (PDF)' },
                  { href: profile.links.github, icon: Github, label: 'GitHub' },
                  { href: profile.links.linkedin, icon: Linkedin, label: 'LinkedIn' },
                  { href: profile.links.blog, icon: Pen, label: 'Through My Eyes — blog' },
                ].map(({ href, icon: I, label }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-2 border border-line px-4 py-2.5 text-[14px] transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg">
                    <I width={16} /> {label}
                    <ArrowUpRight width={13} className="transition-transform group-hover:rotate-45" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Label n="02.3">Three modes</Label>
            <ul className="mt-8 border-t border-line">
              {modes.map((m, i) => (
                <motion.li
                  key={m.k}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease, delay: i * 0.12 }}
                  className="group border-b border-line py-6"
                >
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">0{i + 1} — {m.k}</span>
                  <span className="relative isolate mt-2 block w-fit text-[22px] leading-snug">
                    <span className="absolute -inset-x-1 bottom-[0.1em] -z-10 h-[0.35em] origin-left scale-x-0 bg-hi transition-transform duration-500 group-hover:scale-x-100" />
                    {m.v}
                  </span>
                </motion.li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">From my GitHub profile</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="02.4">Principles</Label>
          <div className="mt-10 border-t border-line">
            {principles.map((p, i) => (
              <Principle key={p.title} p={p} i={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} py-28 lg:py-36`}>
          <Label n="02.5">Recognition</Label>
          <div className="mt-12 grid border-t border-line md:grid-cols-3">
            {[
              { node: <Odometer value={50} prefix="Top " />, label: 'Nothing Essential Lab, Season 1 — globally, among students' },
              { node: <Odometer value={100} prefix="Top " />, label: 'Vadodara Hackathon 6.0' },
              { node: <>CS50</>, label: 'Python — Harvard (edX), 2025' },
            ].map((a, i) => (
              <Reveal key={i} delay={i * 0.1} className={`py-10 ${i ? 'md:border-l md:border-line md:pl-8' : ''} border-b border-line md:border-b-0`}>
                <p className="vf text-[clamp(56px,6vw,100px)] uppercase leading-none [font-variation-settings:'wdth'_78,'wght'_650]">{a.node}</p>
                <p className="mt-5 max-w-[260px] text-[15px] text-muted">{a.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${wrap} grid gap-16 py-28 md:grid-cols-12 lg:py-36`}>
          <div className="md:col-span-4">
            <Label n="02.6">Education</Label>
            <Reveal>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{edu.period}</p>
              <h3 className="vf mt-4 text-[34px] leading-[1.02] [font-variation-settings:'wdth'_88,'wght'_600]">{edu.role}</h3>
              <p className="mt-2 text-muted">{edu.org}</p>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div id="skills" className="scroll-mt-24"><Label n="02.7">Toolkit — spec sheet</Label></div>
            <div className="mt-8 border-t border-line">
              {skills.map((s, si) => (
                <Reveal key={s.group} delay={si * 0.06}>
                  <div className="group grid gap-3 border-b border-line py-5 md:grid-cols-[200px_1fr]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent">{s.group}</span>
                    <span className="flex flex-wrap gap-x-4 gap-y-1 text-[16px]">
                      {s.items.map((it) => (
                        <span key={it} className="transition-colors hover:text-accent">
                          {it}
                        </span>
                      ))}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Rule className="mt-0" />
          </div>
        </div>
      </section>

      <NextPage to="/work" label="Work" n="03" />
    </>
  )
}
