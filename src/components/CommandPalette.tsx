import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import { profile, projects } from '../data'
import { ArrowRight, Mic, Search } from '../icons'
import { pages, type ChapterTranslations } from '../site'
import { ChapterLabels } from './ChapterLabels'
import { ease, Waveform } from './motion'
import { THEME_EVENT } from './palette'

type Item = { id: string; group: 'Pages' | 'Projects' | 'Actions'; label: string; hint: string; keywords: string; translations?: ChapterTranslations; run: () => void }

// Minimal Web Speech API surface (not yet in lib.dom).
type SpeechResult = { isFinal: boolean; 0: { transcript: string } }
type SpeechEvent = { resultIndex: number; results: ArrayLike<SpeechResult> }
type Recognizer = {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((e: SpeechEvent) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
  start: () => void
  stop: () => void
}
type RecognizerCtor = new () => Recognizer
const getRecognizer = (): RecognizerCtor | undefined => {
  const w = window as unknown as { SpeechRecognition?: RecognizerCtor; webkitSpeechRecognition?: RecognizerCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

const FILLER = /^(hey|ok|okay|please|nova|jarvis|go to|goto|open|show( me)?|take me to|navigate to|the|page|project)\s+/i
const clean = (s: string) => {
  let t = s.trim().toLowerCase().replace(/[.?!,]/g, '')
  for (let i = 0; i < 4; i++) t = t.replace(FILLER, '')
  return t
}

function score(item: Item, q: string) {
  if (!q) return 1
  const label = item.label.toLowerCase()
  if (label === q) return 100
  if (label.startsWith(q)) return 60
  if (label.includes(q)) return 40
  const words = q.split(/\s+/)
  const hay = `${label} ${item.hint.toLowerCase()} ${item.keywords}`
  const hits = words.filter((w) => hay.includes(w)).length
  return hits ? (hits / words.length) * 30 : 0
}

export function CommandPalette({ open, listen, onClose }: { open: boolean; listen: boolean; onClose: () => void }) {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const [voice, setVoice] = useState<'idle' | 'listening' | 'unsupported' | 'error'>('idle')
  const [heard, setHeard] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const rec = useRef<Recognizer | null>(null)
  const runRef = useRef<(i: Item) => void>(() => {})

  const items: Item[] = useMemo(
    () => [
      ...pages.map((p) => ({ id: p.path, group: 'Pages' as const, label: p.label, hint: `${p.te} ${p.de}`, keywords: p.path, translations: p, run: () => navigate(p.path) })),
      ...projects.map((p) => ({ id: p.slug, group: 'Projects' as const, label: p.name, hint: p.subtitle, keywords: `${p.tag} ${p.category} ${p.stack.join(' ')}`.toLowerCase(), run: () => navigate(`/lab/${p.slug}`) })),
      { id: 'theme', group: 'Actions', label: 'Switch theme', hint: 'Light ↔ dark', keywords: 'dark light mode theme', run: () => window.dispatchEvent(new CustomEvent(THEME_EVENT)) },
      { id: 'email', group: 'Actions', label: 'Copy email', hint: profile.email, keywords: 'mail contact email', run: () => navigator.clipboard?.writeText(profile.email) },
      { id: 'gh', group: 'Actions', label: 'Open GitHub', hint: 'github.com/MaheshReddy-ML', keywords: 'github code source repos', run: () => window.open(profile.links.github, '_blank', 'noreferrer') },
      { id: 'li', group: 'Actions', label: 'Open LinkedIn', hint: 'in/maheshreddy04', keywords: 'linkedin social', run: () => window.open(profile.links.linkedin, '_blank', 'noreferrer') },
    ],
    [navigate],
  )

  const results = useMemo(() => {
    const t = clean(q)
    return items
      .map((i) => ({ i, s: score(i, t) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.i)
  }, [items, q])

  const run = (i: Item) => {
    onClose()
    setTimeout(i.run, 60)
  }
  runRef.current = run

  const stopVoice = () => {
    rec.current?.stop()
    rec.current = null
  }

  const startVoice = () => {
    const Ctor = getRecognizer()
    if (!Ctor) return setVoice('unsupported')
    stopVoice()
    const r = new Ctor()
    r.lang = 'en-IN'
    r.interimResults = true
    r.continuous = false
    r.onresult = (e) => {
      let text = ''
      let final = false
      for (let k = e.resultIndex; k < e.results.length; k++) {
        text += e.results[k][0].transcript
        if (e.results[k].isFinal) final = true
      }
      setHeard(text)
      setQ(clean(text))
      if (final) {
        const t = clean(text)
        const best = items.map((i) => ({ i, s: score(i, t) })).sort((a, b) => b.s - a.s)[0]
        if (best && best.s >= 30) setTimeout(() => runRef.current(best.i), 650)
      }
    }
    r.onerror = (e) => setVoice(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'error' : 'idle')
    r.onend = () => setVoice((v) => (v === 'listening' ? 'idle' : v))
    try {
      r.start()
      rec.current = r
      setHeard('')
      setVoice('listening')
    } catch {
      setVoice('error')
    }
  }

  useEffect(() => {
    if (!open) {
      stopVoice()
      return
    }
    setQ('')
    setActive(0)
    setHeard('')
    setVoice(getRecognizer() ? 'idle' : 'unsupported')
    setTimeout(() => input.current?.focus(), 50)
    if (listen) startVoice()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, listen])

  useEffect(() => setActive(0), [q])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(results.length - 1, a + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(0, a - 1))
    } else if (e.key === 'Enter' && results[active]) {
      run(results[active])
    } else if (e.key === 'Escape') onClose()
  }

  let idx = -1
  const groups = (['Pages', 'Projects', 'Actions'] as const).map((g) => ({ g, list: results.filter((r) => r.group === g) })).filter((x) => x.list.length)

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <div className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-label="Command palette"
            onKeyDown={onKey}
            initial={{ y: 24, opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="relative w-full max-w-[640px] border border-fg bg-bg shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search width={17} className="shrink-0 text-muted" />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={voice === 'listening' ? 'Listening… try “open Nova”' : 'Jump to a page, project or action'}
                className="h-14 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted"
              />
              {voice !== 'unsupported' && (
                <button
                  onClick={() => (voice === 'listening' ? (stopVoice(), setVoice('idle')) : startVoice())}
                  aria-label="Voice command"
                  className={`flex h-8 items-center gap-2 border px-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${voice === 'listening' ? 'border-accent bg-accent text-accent-fg' : 'border-line text-muted hover:text-fg'}`}
                >
                  {voice === 'listening' ? <Waveform bars={6} className="h-3" /> : <Mic width={13} height={13} />}
                  {voice === 'listening' ? 'Stop' : 'Speak'}
                </button>
              )}
              <kbd className="hidden h-6 items-center border border-line px-1.5 font-mono text-[10px] text-muted sm:flex">ESC</kbd>
            </div>

            <AnimatePresence>
              {(voice === 'listening' || heard || voice === 'error') && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-b border-line">
                  <p className="flex items-center gap-3 px-4 py-2.5 font-mono text-[11px] text-muted">
                    <span className="text-accent">[{voice === 'listening' ? 'REC' : voice === 'error' ? 'ERR' : 'END'}]</span>
                    {voice === 'error' ? 'Microphone unavailable here — type instead.' : heard ? <span className="text-fg">“{heard}”</span> : 'Say a page or project name…'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="max-h-[52vh] overflow-y-auto py-2" data-lenis-prevent>
              {groups.length === 0 && <p className="px-4 py-8 text-center text-[14px] text-muted">Nothing matches “{q}”.</p>}
              {groups.map(({ g, list }) => (
                <div key={g} className="py-1">
                  <p className="px-4 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{g}</p>
                  {list.map((it) => {
                    idx++
                    const on = idx === active
                    const my = idx
                    return (
                      <button
                        key={it.id}
                        onMouseMove={() => setActive(my)}
                        onClick={() => run(it)}
                        className={`relative flex w-full items-center gap-4 px-4 py-2.5 text-left transition-colors ${on ? 'text-accent-fg' : ''}`}
                      >
                        {on && <motion.span layoutId="palette-active" className="absolute inset-0 bg-accent" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                        <span className="relative flex-1 text-[15px]">{it.label}</span>
                        <span className={`relative max-w-[55%] text-right text-[12.5px] ${on ? 'text-accent-fg/75' : 'text-muted'}`}>
                          {it.translations
                            ? <ChapterLabels labels={it.translations} className="justify-end" />
                            : <span className="block truncate">{it.hint}</span>}
                        </span>
                        <ArrowRight width={14} className={`relative shrink-0 transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`} />
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span>↑↓ move · ↵ open</span>
              <span className="hidden sm:inline">{voice === 'unsupported' ? 'Voice needs Chrome or Safari' : 'Or say “open TraceAI”'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
