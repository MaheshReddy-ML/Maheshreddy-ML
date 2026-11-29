import { useId, type CSSProperties, type ReactNode } from 'react'
import about from '../../assets/about.jpg'
import home from '../../assets/hero.jpg'
import lab from '../../assets/lab.jpg'
import research from '../../assets/research.jpg'
import work from '../../assets/work.jpg'
import './exported-scene.css'

/**
 * Living layers drawn over the photographs. Every scene uses the same
 * 1200 × 675 coordinate space as its 16:9 source image, so shapes sit exactly
 * on the lamp, screen or window they animate. All motion is CSS (transform /
 * opacity) and pauses when the frame leaves the viewport.
 */
export type ExportedSceneName = 'home' | 'about' | 'work' | 'research' | 'lab'

const photographs = {
  home: { src: home, alt: 'An open notebook and an audio workstation beside a mountain-view window' },
  about: { src: about, alt: 'A reading chair, desk lamp and microphone beside a sunlit bookshelf' },
  work: { src: work, alt: 'Two screens with pipeline charts against the Hyderabad skyline at dusk' },
  research: { src: research, alt: 'Marked-up papers and an open research notebook catching window light' },
  lab: { src: lab, alt: 'A microphone, small computer and monitors displaying audio waveforms' },
}

type V = CSSProperties & Record<`--${string}`, string | number>
const v = (o: Record<string, string | number>, extra: CSSProperties = {}): V => ({ ...extra, ...Object.fromEntries(Object.entries(o).map(([k, x]) => [`--${k}`, x])) }) as V
const WARM = '#ffcf8a'

// deterministic pseudo-random, so renders are stable
const rnd = (i: number, s = 1) => {
  const x = Math.sin(i * 12.9898 * s + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-warm`}>
        <stop offset="0" stopColor="#fff3d6" stopOpacity="1" />
        <stop offset="0.25" stopColor={WARM} stopOpacity="0.75" />
        <stop offset="1" stopColor={WARM} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-sun`}>
        <stop offset="0" stopColor="#fff7e0" stopOpacity="0.95" />
        <stop offset="0.35" stopColor="#ffc06b" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ff9a4a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-cloud`}>
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.7" />
        <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.25" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-dusk`}>
        <stop offset="0" stopColor="#ffd2b0" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffb08a" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
      <radialGradient id={`${id}-pool`}>
        <stop offset="0" stopColor={WARM} stopOpacity="0.6" />
        <stop offset="0.45" stopColor={WARM} stopOpacity="0.22" />
        <stop offset="1" stopColor={WARM} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-scan`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0.85" />
      </linearGradient>
    </defs>
  )
}

/** Soft light that breathes (slow) or flickers (flame). */
function Glow({ id, x, y, r, fill = 'warm', lo = 0.55, hi = 1, dur = 6, flicker = false, delay = 0 }: { id: string; x: number; y: number; r: number; fill?: string; lo?: number; hi?: number; dur?: number; flicker?: boolean; delay?: number }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={`url(#${id}-${fill})`}
      className={flicker ? 'fx-flicker' : 'fx-glow'}
      style={v({ lo, hi, dur: `${dur}s` }, { mixBlendMode: 'screen', animationDelay: `${delay}s` })}
    />
  )
}

/** A soft pool of lamplight falling below the shade (no hard edges). */
function Pool({ id, x, y, rx, ry, dur = 8 }: { id: string; x: number; y: number; rx: number; ry: number; dur?: number }) {
  return <ellipse cx={x} cy={y + ry * 0.55} rx={rx} ry={ry} fill={`url(#${id}-pool)`} className="fx-glow" style={v({ lo: 0.55, hi: 0.95, dur: `${dur}s` }, { mixBlendMode: 'screen' })} />
}

/**
 * A sunbeam from (x1,y1) to (x2,y2), widening from w1 to w2. Opacity fades
 * across its width, and it runs past the frame so no end edge shows.
 */
function Beam({ id, x1, y1, x2, y2, w1, w2, dur = 11, hi = 0.8 }: { id: string; x1: number; y1: number; x2: number; y2: number; w1: number; w2: number; dur?: number; hi?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const px = -(y2 - y1) / len
  const py = (x2 - x1) / len
  const pts = [
    [x1 + (px * w1) / 2, y1 + (py * w1) / 2],
    [x1 - (px * w1) / 2, y1 - (py * w1) / 2],
    [x2 - (px * w2) / 2, y2 - (py * w2) / 2],
    [x2 + (px * w2) / 2, y2 + (py * w2) / 2],
  ]
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const half = (w1 + w2) / 4
  const gid = `${id}-beam-${Math.round(x1)}-${Math.round(y1)}`
  return (
    <g>
      <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={mx + px * half} y1={my + py * half} x2={mx - px * half} y2={my - py * half}>
        <stop offset="0" stopColor="#fff0c8" stopOpacity="0" />
        <stop offset="0.5" stopColor="#fff0c8" stopOpacity="0.42" />
        <stop offset="1" stopColor="#fff0c8" stopOpacity="0" />
      </linearGradient>
      <polygon points={pts.map((p) => p.join(',')).join(' ')} fill={`url(#${gid})`} className="fx-glow" style={v({ lo: 0.35, hi, dur: `${dur}s` }, { mixBlendMode: 'screen', transformOrigin: 'top right' })} />
    </g>
  )
}

/** Wisps of steam rising from a cup. */
function Steam({ id, x, y, n = 3, h = 70 }: { id: string; x: number; y: number; n?: number; h?: number }) {
  const s = h / 70
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={`url(#${id}-soft)`}>
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d="M0 0 C-8 -14 8 -24 0 -36 S-8 -58 0 -70"
          transform={`translate(${(i - (n - 1) / 2) * 9} 0)`}
          fill="none"
          stroke="#fff"
          strokeWidth={4.2 - i * 0.6}
          strokeLinecap="round"
          className="fx-rise"
          style={v({ o: 0.32, dx: `${(i % 2 ? -1 : 1) * 6}px`, dy: '-46px', dur: `${4.2 + i * 0.9}s` }, { animationDelay: `${-i * 1.5}s` })}
        />
      ))}
    </g>
  )
}

/** Soft clouds drifting across a clipped window of sky. */
function Clouds({ id, clip, n = 4, y0, y1, tint = 'cloud', dur = 70, scale = 1 }: { id: string; clip: [number, number, number, number]; n?: number; y0: number; y1: number; tint?: string; dur?: number; scale?: number }) {
  const cid = `${id}-clip-${clip.join('-')}`
  const [cx, , cw] = clip
  return (
    <g>
      <clipPath id={cid}>
        <rect x={clip[0]} y={clip[1]} width={clip[2]} height={clip[3]} />
      </clipPath>
      <g clipPath={`url(#${cid})`}>
        {Array.from({ length: n }, (_, i) => {
          const y = y0 + (y1 - y0) * rnd(i, 3)
          const w = (70 + 60 * rnd(i, 5)) * scale
          return (
            <g key={i} transform={`translate(${cx - w} ${y})`}>
              <g className="fx-drift" style={v({ from: '0px', to: `${cw + w * 2}px`, dur: `${dur + 30 * rnd(i, 7)}s` }, { animationDelay: `${-(dur * (i / n))}s` })}>
                <ellipse cx={0} cy={0} rx={w} ry={w * 0.32} fill={`url(#${id}-${tint})`} />
                <ellipse cx={w * 0.35} cy={-w * 0.12} rx={w * 0.55} ry={w * 0.26} fill={`url(#${id}-${tint})`} />
                <ellipse cx={-w * 0.4} cy={w * 0.04} rx={w * 0.5} ry={w * 0.2} fill={`url(#${id}-${tint})`} />
              </g>
            </g>
          )
        })}
      </g>
    </g>
  )
}

/** Live audio waveform drawn over a monitor (covers the printed one). */
function Wave({ x, y, w, h, n = 44, color = '#ff9a3c', bg = '#121318' }: { x: number; y: number; w: number; h: number; n?: number; color?: string; bg?: string }) {
  const bw = w / n
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={bg} rx={2} />
      {Array.from({ length: n }, (_, i) => {
        const env = Math.sin((Math.PI * (i + 0.5)) / n) ** 0.7
        const amp = (0.25 + 0.75 * rnd(i, 2)) * env * (h / 2 - 3)
        return (
          <rect
            key={i}
            x={x + i * bw + bw * 0.2}
            y={y + h / 2 - amp}
            width={Math.max(1, bw * 0.6)}
            height={amp * 2}
            rx={0.6}
            fill={color}
            className="fx-eq"
            style={v({ a: 0.15 + 0.2 * rnd(i, 4), dur: `${0.7 + 0.8 * rnd(i, 6)}s` }, { animationDelay: `${-rnd(i, 8) * 1.5}s` })}
          />
        )
      })}
    </g>
  )
}

/** Bar chart / spectrum bars that rise from a baseline. */
function Bars({ x, y, w, h, n = 20, color = '#ff9a3c', bg, opacity = 1 }: { x: number; y: number; w: number; h: number; n?: number; color?: string; bg?: string; opacity?: number }) {
  const bw = w / n
  return (
    <g opacity={opacity}>
      {bg && <rect x={x} y={y} width={w} height={h} fill={bg} rx={1.5} />}
      {Array.from({ length: n }, (_, i) => {
        const bh = (0.35 + 0.65 * rnd(i, 9)) * (h - 3)
        return (
          <rect
            key={i}
            x={x + i * bw + bw * 0.18}
            y={y + h - 1.5 - bh}
            width={Math.max(1, bw * 0.64)}
            height={bh}
            fill={color}
            className="fx-eq fx-bottom"
            style={v({ a: 0.3 + 0.3 * rnd(i, 10), dur: `${1.2 + 1.4 * rnd(i, 11)}s` }, { animationDelay: `${-rnd(i, 12) * 2}s` })}
          />
        )
      })}
    </g>
  )
}

/** A playhead sweeping across a spectrogram. */
function Scan({ id, x, y, w, h, dur = 5 }: { id: string; x: number; y: number; w: number; h: number; dur?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fx-drift" style={v({ from: '0px', to: `${w}px`, dur: `${dur}s` })}>
        <rect x={-18} y={0} width={18} height={h} fill={`url(#${id}-scan)`} opacity={0.35} />
        <rect x={-0.75} y={0} width={1.5} height={h} fill="#fff" opacity={0.9} />
      </g>
    </g>
  )
}

/** Small lights that blink out of step. */
function Twinkle({ points, color = '#ffc77a', r = 1.6, dur = 3 }: { points: [number, number][]; color?: string; r?: number; dur?: number }) {
  return (
    <g>
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={color} className="fx-twinkle" style={v({ dur: `${dur * (0.6 + rnd(i, 13))}s` }, { animationDelay: `${-rnd(i, 14) * dur}s` })} />
      ))}
    </g>
  )
}

/** Dust motes drifting through a sunbeam. */
function Motes({ box, n = 14 }: { box: [number, number, number, number]; n?: number }) {
  const [x, y, w, h] = box
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <circle
          key={i}
          cx={x + w * rnd(i, 15)}
          cy={y + h * rnd(i, 16)}
          r={0.8 + rnd(i, 17) * 1.4}
          fill="#fff6dc"
          className="fx-rise"
          style={v({ o: 0.7, dx: `${-10 - 14 * rnd(i, 18)}px`, dy: `${-20 - 30 * rnd(i, 19)}px`, dur: `${6 + 6 * rnd(i, 20)}s` }, { animationDelay: `${-rnd(i, 21) * 10}s` })}
        />
      ))}
    </g>
  )
}

/** A highlighted line travelling down a code editor. */
function CodeCursor({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fx-drift-y" style={v({ from: '0px', to: `${h - 8}px`, dur: '7s' })}>
        <rect x={0} y={0} width={w} height={7} fill="#ffffff" opacity={0.08} />
        <rect x={0} y={0} width={2} height={7} fill="#ff9a3c" className="fx-twinkle" style={v({ dur: '1s' })} />
      </g>
    </g>
  )
}

const cityLights: [number, number][] = Array.from({ length: 46 }, (_, i) => {
  const x = 618 + rnd(i, 22) * 530
  const yMax = x > 835 ? 215 : 268
  return [x, 150 + rnd(i, 23) * (yMax - 150)]
})

const scenes: Record<ExportedSceneName, (id: string) => ReactNode> = {
  home: (id) => (
    <>
      <Glow id={id} x={1150} y={60} r={140} fill="sun" lo={0.25} hi={0.5} dur={9} />
      <Clouds id={id} clip={[888, 0, 312, 145]} y0={35} y1={115} n={4} dur={80} />
      <Clouds id={id} clip={[950, 228, 250, 105]} y0={262} y1={318} n={3} dur={95} scale={1.5} />
      <Wave x={691} y={268} w={175} h={46} n={46} bg="#121212" />
      <Bars x={692} y={340} w={106} h={58} n={18} color="#ffb24d" opacity={0.35} />
      <Scan id={id} x={692} y={338} w={162} h={60} dur={4.5} />
      <Steam id={id} x={852} y={424} n={3} h={78} />
      <Glow id={id} x={1152} y={462} r={150} lo={0.25} hi={0.45} dur={7} />
      <Glow id={id} x={1152} y={462} r={58} flicker dur={2.8} />
    </>
  ),
  about: (id) => (
    <>
      <Glow id={id} x={1150} y={120} r={170} fill="sun" lo={0.25} hi={0.5} dur={10} />
      <Beam id={id} x1={1180} y1={-40} x2={700} y2={760} w1={150} w2={330} dur={11} />
      <Motes box={[880, 160, 190, 260]} n={16} />
      <Pool id={id} x={848} y={236} rx={150} ry={170} dur={8} />
      <Glow id={id} x={845} y={226} r={150} lo={0.3} hi={0.55} dur={8} />
      <Glow id={id} x={845} y={226} r={46} lo={0.75} hi={1} dur={8} />
      <Steam id={id} x={975} y={402} n={2} h={58} />
    </>
  ),
  work: (id) => (
    <>
      <Clouds id={id} clip={[612, 0, 588, 118]} y0={22} y1={92} n={5} tint="dusk" dur={90} scale={1.3} />
      <Twinkle points={cityLights} />
      <Glow id={id} x={500} y={205} r={30} flicker dur={3.2} />
      <Bars x={880} y={312} w={136} h={29} n={24} bg="#181418" />
      <Bars x={690} y={367} w={88} h={29} n={16} bg="#191919" />
      <Bars x={1135} y={384} w={56} h={32} n={9} bg="#1b181a" />
      <Glow id={id} x={1134} y={304} r={16} lo={0.4} hi={1} dur={2.4} />
      <Steam id={id} x={546} y={446} n={3} h={70} />
    </>
  ),
  research: (id) => (
    <>
      <Glow id={id} x={1120} y={100} r={200} fill="sun" lo={0.25} hi={0.5} dur={10} />
      <Beam id={id} x1={1150} y1={-80} x2={560} y2={820} w1={130} w2={300} dur={12} hi={0.7} />
      <Motes box={[760, 120, 260, 300]} n={14} />
      <Scan id={id} x={494} y={20} w={166} h={100} dur={6} />
      <Scan id={id} x={700} y={18} w={120} h={88} dur={4.8} />
      <Scan id={id} x={704} y={139} w={98} h={72} dur={5.4} />
      <Steam id={id} x={972} y={298} n={2} h={56} />
    </>
  ),
  lab: (id) => (
    <>
      <Wave x={818} y={197} w={172} h={78} n={52} bg="#16100c" />
      <Bars x={850} y={305} w={136} h={32} n={26} color="#ff8a2a" bg="#18130f" />
      <CodeCursor x={1040} y={172} w={156} h={166} />
      <Twinkle points={[[727, 379], [738, 379], [727, 405], [738, 405], [749, 405], [727, 431], [727, 456], [738, 456], [684, 478]]} color="#ffae5c" r={1.8} dur={1.8} />
      <Glow id={id} x={633} y={118} r={44} flicker dur={3.4} delay={-1} />
      <Glow id={id} x={1081} y={420} r={140} lo={0.25} hi={0.45} dur={7} />
      <Glow id={id} x={1081} y={420} r={52} flicker dur={2.6} />
    </>
  ),
}


export function ExportedScene({ name, active }: { name: ExportedSceneName; active: boolean }) {
  const id = `exported-scene-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const { src, alt } = photographs[name]

  return (
    <svg viewBox="0 0 1200 675" className="portfolio-scene" data-scene={name} data-active={active} role="img" aria-labelledby={`${id}-title`}>
      <title id={`${id}-title`}>{alt}</title>
      <Defs id={id} />
      <image href={src} width="1200" height="675" />
      <g aria-hidden="true">{scenes[name](id)}</g>
    </svg>
  )
}
