import { useEffect, useRef, useState } from 'react'

/**
 * A live oscilloscope. By default the signal is driven by cursor velocity;
 * with permission it switches to the microphone via the Web Audio API.
 */
export function Scope({ height = 120, className = '', label = 'CH-01' }: { height?: number; className?: string; label?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const analyser = useRef<AnalyserNode | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const audio = useRef<AudioContext | null>(null)
  const hoverX = useRef<number | null>(null)
  const [mic, setMic] = useState<'off' | 'on' | 'blocked'>('off')

  useEffect(() => {
    const canvas = canvasRef.current!
    const g = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let t = 0
    let energy = 0
    let lx = 0
    let ly = 0
    let lt = performance.now()
    let visible = true
    let fg = '#000'
    let accent = '#00f'
    let line = 'rgba(0,0,0,.12)'
    const buf = new Uint8Array(2048)

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      fg = cs.getPropertyValue('--fg').trim()
      accent = cs.getPropertyValue('--accent').trim()
      line = cs.getPropertyValue('--line').trim()
    }
    readColors()
    const mo = new MutationObserver(readColors)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      const dt = Math.max(16, now - lt)
      const v = Math.hypot(e.clientX - lx, e.clientY - ly) / dt
      energy = Math.min(1, energy + v * 0.05)
      lx = e.clientX
      ly = e.clientY
      lt = now
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const draw = () => {
      raf = 0
      if (!visible) return
      t += reduce ? 0.002 : 0.016
      energy *= 0.966
      g.clearRect(0, 0, w, h)
      const mid = h / 2

      // ruler ticks + baseline
      g.fillStyle = line
      for (let x = 0; x < w; x += 10) {
        const major = x % 100 === 0
        g.fillRect(x, h - (major ? 9 : 4), 1, major ? 9 : 4)
      }
      g.fillRect(0, mid, w, 1)

      const an = analyser.current
      if (an) an.getByteTimeDomainData(buf)
      const amp = (0.1 + energy * 0.9) * (mid - 14)
      const trace = (phase: number, scale: number) => {
        g.beginPath()
        for (let x = 0; x <= w; x += 2) {
          const u = x / w
          const env = Math.pow(Math.sin(Math.PI * u), 0.85)
          let y: number
          if (an) {
            const i = Math.floor(u * (an.fftSize - 1))
            y = ((buf[i] - 128) / 128) * (mid - 10) * 2.2 * scale
          } else {
            y =
              (Math.sin(u * 21 + t * 2.1 + phase) * 0.55 +
                Math.sin(u * 59 - t * 3.3 + phase * 2) * 0.3 * (0.3 + energy) +
                Math.sin(u * 141 + t * 6.2) * 0.18 * energy) *
              amp *
              scale
          }
          const yy = mid + y * env
          if (x === 0) g.moveTo(x, yy)
          else g.lineTo(x, yy)
        }
      }
      g.lineWidth = 1
      g.strokeStyle = line
      trace(1.7, 0.55)
      g.stroke()
      g.lineWidth = 1.6
      g.strokeStyle = accent
      trace(0, 1)
      g.stroke()

      const hx = hoverX.current
      if (hx != null) {
        g.fillStyle = fg
        g.fillRect(hx, 0, 1, h - 12)
        g.font = '10px "Geist Mono", ui-monospace, monospace'
        g.fillText(`t=${((hx / w) * 4).toFixed(2)}s`, hx + 6, 11)
      }
      raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(draw)
    })
    io.observe(canvas)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  useEffect(
    () => () => {
      stream.current?.getTracks().forEach((tr) => tr.stop())
      audio.current?.close()
    },
    [],
  )

  const toggleMic = async () => {
    if (mic === 'on') {
      stream.current?.getTracks().forEach((tr) => tr.stop())
      audio.current?.close()
      analyser.current = null
      setMic('off')
      return
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ac = new AudioContext()
      const an = ac.createAnalyser()
      an.fftSize = 2048
      ac.createMediaStreamSource(s).connect(an)
      analyser.current = an
      stream.current = s
      audio.current = ac
      setMic('on')
    } catch {
      setMic('blocked')
    }
  }

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
        <span>
          {label} · input <span className="text-fg">{mic === 'on' ? 'microphone' : 'cursor velocity'}</span>
        </span>
        <button onClick={toggleMic} className="group flex items-center gap-2 transition-colors hover:text-fg">
          <span className={`size-1.5 rounded-full ${mic === 'on' ? 'animate-pulse bg-accent' : 'bg-muted'}`} />
          {mic === 'on' ? 'Live — speak' : mic === 'blocked' ? 'Mic unavailable' : 'Use microphone'}
        </button>
      </div>
      <canvas
        ref={canvasRef}
        style={{ height }}
        className="mt-3 block w-full"
        onPointerMove={(e) => (hoverX.current = e.nativeEvent.offsetX)}
        onPointerLeave={() => (hoverX.current = null)}
        aria-hidden
      />
    </div>
  )
}
