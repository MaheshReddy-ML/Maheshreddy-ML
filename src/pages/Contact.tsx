import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { NextPage } from '../components/NextPage'
import { PageIntro } from '../components/PageIntro'
import { Label, Magnetic, Reveal, ease, useReady } from '../components/motion'
import { profile } from '../data'
import { ArrowRight, ArrowUpRight, Github, Linkedin, Pen } from '../icons'
import { wrap } from '../site'

const hellos = [
  { text: 'Hello', cls: 'font-display', lang: 'en' },
  { text: 'Hallo', cls: 'font-display', lang: 'de' },
  { text: 'నమస్కారం', cls: 'font-te', lang: 'te' },
  { text: 'नमस्ते', cls: 'font-hi', lang: 'hi' },
]

function Hello() {
  const ready = useReady()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!ready) return
    const t = setInterval(() => setI((v) => (v + 1) % hellos.length), 2600)
    return () => clearInterval(t)
  }, [ready])
  const h = hellos[i]
  return (
    <span className="relative block h-[0.98em] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={h.text}
          lang={h.lang}
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className={`absolute inset-x-0 top-0 block ${h.cls} ${h.cls === 'font-display' ? '' : 'text-[0.62em] leading-[1.5]'}`}
          style={h.cls === 'font-display' ? { fontVariationSettings: "'wdth' 84, 'wght' 600" } : undefined}
        >
          {h.text}
          <span className="text-accent">.</span>
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const topics = ['Research collaboration', 'Internship', 'Open source', 'Just saying hi']
type Delivery = { status: 'idle' | 'sending' | 'sent' } | { status: 'error'; emailDraft: string }

function Field({ label, n, children }: { label: string; n: string; children: ReactNode }) {
  return (
    <label className="group block">
      <span className="flex justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted transition-colors group-focus-within:text-accent">
        <span>{label}</span>
        <span>{n}</span>
      </span>
      <span className="relative mt-2 block">
        {children}
        <span className="absolute inset-x-0 bottom-0 h-px bg-line" />
        <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-focus-within:scale-x-100" />
      </span>
    </label>
  )
}

export default function Contact() {
  const [topic, setTopic] = useState(topics[0])
  const [delivery, setDelivery] = useState<Delivery>({ status: 'idle' })
  const [copied, setCopied] = useState(false)
  const pending = useRef(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (pending.current) return

    const payload = new URLSearchParams()
    new FormData(e.currentTarget).forEach((value, key) => {
      if (typeof value === 'string') payload.append(key, value)
    })
    pending.current = true
    setDelivery({ status: 'sending' })

    try {
      const response = await fetch('/', {
        method: 'POST',
        body: payload,
        signal: AbortSignal.timeout(12000),
      })
      if (!response.ok) throw new Error(`Form submission failed (${response.status})`)
      setDelivery({ status: 'sent' })
    } catch {
      const subject = `${payload.get('topic')} — via portfolio`
      const body = `${payload.get('message')}\n\n— ${payload.get('name')} (${payload.get('email')})`
      setDelivery({
        status: 'error',
        emailDraft: `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      })
    } finally {
      pending.current = false
    }
  }
  const input = 'w-full bg-transparent py-3 text-[20px] text-fg outline-none placeholder:text-muted/60'

  return (
    <>
      <PageIntro
        n="06"
        label="Contact"
        titleNode={<Hello />}
        intro="Open to research collaborations, internships and long conversations about voice agents, local LLMs and model evaluation."
        scene="contact"
        fig="06"
        caption="Window, Western Ghats, dusk"
      />

      <section className="border-t border-line">
        <div className={`${wrap} grid gap-20 py-28 md:grid-cols-12 lg:py-36`}>
          <div className="md:col-span-5">
            <Label n="06.1">Direct</Label>
            <Reveal>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(profile.email)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1800)
                }}
                data-cursor={copied ? 'Copied' : 'Copy'}
                className="group mt-10 block text-left"
              >
                <span className="vf block break-all text-[clamp(28px,3vw,46px)] leading-tight transition-colors [font-variation-settings:'wdth'_85,'wght'_560] group-hover:text-accent">{profile.email}</span>
                <span className="relative mt-3 block h-4 overflow-hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? 'c' : 'n'} initial={{ y: 16 }} animate={{ y: 0 }} exit={{ y: -16 }} className={`block ${copied ? 'text-accent' : ''}`}>
                      {copied ? 'Copied to clipboard ✓' : 'Click to copy'}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </Reveal>

            <div className="mt-12 border-t border-line">
              {[
                { href: profile.links.linkedin, icon: Linkedin, label: 'LinkedIn', sub: 'in/maheshreddy04' },
                { href: profile.links.github, icon: Github, label: 'GitHub', sub: 'MaheshReddy-ML' },
                { href: profile.links.blog, icon: Pen, label: 'Blog', sub: 'Through My Eyes' },
              ].map(({ href, icon: I, label, sub }, i) => (
                <Reveal key={label} delay={0.1 + i * 0.07}>
                  <a href={href} target="_blank" rel="noreferrer" className="group relative flex items-center gap-5 overflow-hidden border-b border-line py-5">
                    <span className="absolute inset-0 origin-left scale-x-0 bg-fg transition-transform duration-600 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100" />
                    <I width={20} className="relative transition-colors group-hover:text-bg" />
                    <span className="relative flex-1">
                      <span className="block text-[17px] transition-colors group-hover:text-bg">{label}</span>
                      <span className="block font-mono text-[11px] text-muted transition-colors group-hover:text-bg/60">{sub}</span>
                    </span>
                    <ArrowUpRight width={18} className="relative mr-3 transition-all duration-500 group-hover:rotate-45 group-hover:text-bg" />
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {profile.location} · {profile.phone}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Label n="06.2">Write a note</Label>
            <Reveal delay={0.1}>
              <div className="mt-10">
                <AnimatePresence mode="wait">
                  {delivery.status !== 'sent' ? (
                    <motion.form key="form" name="contact" method="post" onSubmit={submit} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} className="space-y-10">
                      <input type="hidden" name="form-name" value="contact" />
                      <input type="hidden" name="topic" value={topic} />
                      <input type="text" name="bot-field" autoComplete="off" tabIndex={-1} hidden />
                      <fieldset disabled={delivery.status === 'sending'} className="min-w-0 space-y-10">
                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">01 — I'd like to talk about</p>
                          <div className="mt-4 flex flex-wrap gap-1">
                            {topics.map((t) => (
                              <button type="button" key={t} aria-pressed={topic === t} onClick={() => setTopic(t)} className={`relative border px-3.5 py-2 text-[14px] transition-colors ${topic === t ? 'border-accent text-accent-fg' : 'border-line text-muted hover:text-fg'}`}>
                                {topic === t && <motion.span layoutId="topic" className="absolute inset-0 bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                                <span className="relative">{t}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="grid gap-10 md:grid-cols-2">
                          <Field label="Your name" n="02">
                            <input name="name" required placeholder="Ada Lovelace" className={input} />
                          </Field>
                          <Field label="Email" n="03">
                            <input name="email" type="email" required placeholder="you@domain.com" className={input} />
                          </Field>
                        </div>
                        <Field label="Message" n="04">
                          <textarea name="message" required rows={4} placeholder="Tell me what you're building…" className={`${input} resize-none`} />
                        </Field>
                      </fieldset>
                      {delivery.status === 'error' && (
                        <p role="alert" className="text-[15px] leading-relaxed text-muted">
                          We couldn’t confirm delivery. Try again or{' '}
                          <a href={delivery.emailDraft} className="font-medium text-accent underline underline-offset-4">email this note directly</a>.
                        </p>
                      )}
                      <Magnetic>
                        <button type="submit" disabled={delivery.status === 'sending'} className="group relative flex items-center gap-3 overflow-hidden bg-accent px-7 py-4 text-[15px] font-medium text-accent-fg disabled:opacity-75">
                          <span className="absolute inset-0 origin-left scale-x-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100" />
                          <span className="relative transition-colors group-hover:text-bg">{delivery.status === 'sending' ? 'Sending…' : 'Send message'}</span>
                          <ArrowRight width={16} className="relative transition-all group-hover:translate-x-1 group-hover:text-bg" />
                        </button>
                      </Magnetic>
                    </motion.form>
                  ) : (
                    <motion.div key="sent" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="relative min-h-[420px] overflow-hidden border border-line bg-card p-6 sm:p-9">
                      <div className="absolute inset-x-0 top-0 h-1 bg-accent" aria-hidden="true" />
                      <div role="status">
                        <div className="flex items-start justify-between gap-4" aria-hidden="true">
                          <svg width="88" height="68" viewBox="0 0 88 68" fill="none" className="text-accent">
                            <path d="M5 30h15M9 41h11M14 52h6" stroke="currentColor" strokeWidth="1.5" opacity=".42" />
                            <path d="M27 29h45v29H27z" fill="currentColor" opacity=".13" />
                            <path d="M38 29V9h23l7 7v13M61 9v8h7M45 21h15" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                            <motion.path d="M27 29h45v29H27zM28 30l22 16 21-16M28 57l14-12m29 12L58 45" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.65, ease }} />
                          </svg>
                          <img src="/favicon.svg" alt="" width={38} height={38} />
                        </div>
                        <h3 className="vf mt-7 text-[clamp(44px,5vw,68px)] uppercase leading-[0.86] [font-variation-settings:'wdth'_80,'wght'_650]">Message received</h3>
                        <p className="mt-4 max-w-sm text-muted">Thanks for reaching out. I usually reply within a couple of days.</p>
                      </div>
                      <button type="button" onClick={() => setDelivery({ status: 'idle' })} className="mt-8 w-fit font-mono text-[11px] uppercase tracking-[0.2em] text-muted underline-offset-4 hover:text-accent hover:underline">
                        Write another
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <NextPage to="/" label="Home" n="01" />
    </>
  )
}
