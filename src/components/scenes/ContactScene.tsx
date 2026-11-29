import { useId } from 'react'
import { Clouds } from './clouds'
import photo from '../../assets/bw-contact.jpg'

const tints = [
  { d: 'M638 0H1490V264L1175 236L655 292Z', color: '#879db4', strength: 0.91 },
  { d: 'M654 153L1430 96L1432 274L650 376Z', color: '#cba590', strength: 0.83 },
  { d: 'M634 0L799 14L742 188L814 376L907 509L716 557L617 482ZM1124 0H1425L1481 147L1403 205L1323 133L1216 115Z', color: '#617965', strength: 0.93 },
  { d: 'M666 290Q896 274 1096 256T1356 222L1454 533L1354 596L713 511Z', color: '#647d73', strength: 0.83 },
  { d: 'M429 630L667 531L933 587L1536 610V864H1125L439 678Z', color: '#856e59', strength: 0.83 },
  { d: 'M829 626L1079 599L1163 644L1137 705L1226 746L1041 760L858 688Z', color: '#c6b69d', strength: 0.81 },
  { d: 'M1241 290L1289 216L1513 244L1536 327L1431 378L1263 344Z', color: '#9e856e', strength: 0.78 },
]

function Lamp({ x, y, spread, id }: { x: number; y: number; spread: number; id: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="scene-lamp">
        <ellipse cx="14" cy={spread * 0.48} rx={spread * 1.38} ry={spread * 0.76} fill={`url(#${id}-halo)`} opacity=".38" />
        <ellipse cx="0" cy="9" rx={spread} ry={spread * 0.62} fill={`url(#${id}-halo)`} />
        <ellipse cx="0" cy="0" rx={spread * 0.46} ry={spread * 0.19} fill={`url(#${id}-bulb)`} />
      </g>
    </g>
  )
}

function Steam({ x, y, id }: { x: number; y: number; id: string }) {
  return (
    <g transform={`translate(${x} ${y})`} filter={`url(#${id}-soft)`}>
      <path d="M8 4C2-6-7-11 0-24S29-36 18-51 2-73 8-92" className="scene-steam" />
      <path d="M-8 4C2-12 9-11 5-30S-22-45-12-66 2-83-8-107" className="scene-steam scene-steam-second" />
    </g>
  )
}

export function ContactScene({ active }: { active: boolean }) {
  const id = `scene-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <svg
      className="portfolio-scene"
      data-scene="contact"
      data-active={active}
      viewBox="0 0 1536 864"
      role="img"
      aria-labelledby={`${id}-title`}
    >
      <title id={`${id}-title`}>A glowing desk lamp and a steaming cup beside a window overlooking the Western Ghats</title>
      <defs>
        <filter id={`${id}-grade`} colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncR type="table" tableValues=".016 .102 .247 .414 .589 .751 .901 1" />
            <feFuncG type="table" tableValues=".019 .110 .249 .410 .577 .739 .890 .989" />
            <feFuncB type="table" tableValues=".026 .121 .256 .403 .555 .705 .864 .966" />
          </feComponentTransfer>
        </filter>
        <filter id={`${id}-soft`} x="-100%" y="-20%" width="300%" height="140%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <radialGradient id={`${id}-halo`}>
          <stop stopColor="var(--scene-glow)" stopOpacity=".54" />
          <stop offset=".43" stopColor="var(--scene-glow)" stopOpacity=".18" />
          <stop offset="1" stopColor="var(--scene-glow)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-bulb`}>
          <stop stopColor="var(--scene-bulb)" stopOpacity=".78" />
          <stop offset="1" stopColor="var(--scene-glow)" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-tint-edge`} x="-5%" y="-8%" width="110%" height="116%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>
      <image href={photo} width="1536" height="864" className="scene-photo" filter={`url(#${id}-grade)`} />
      <g className="scene-tints" filter={`url(#${id}-tint-edge)`}>
        {tints.map(({ d, color, strength = 1 }) =>
          <path key={d} d={d} fill={color} opacity={strength} />,
        )}
      </g>
      <Clouds id={id} layers={[
        { distance: 'near', x: 974, y: 354, scale: 1.08, clip: 'M750 308Q783 315 812 303Q886 333 962 323Q1033 329 1111 320L1183 311L1225 304L1210 328L1172 344L1140 361L1117 386L1084 401L1068 426L1036 443L986 446L964 435L928 414L900 407L871 392L856 372L816 352L779 348Z' },
        { distance: 'far', x: 1043, y: 147, scale: 1.19, clip: 'M751 112L815 104L862 93L921 98L972 94L1040 78L1130 73L1210 87L1280 107L1292 160L1257 177L1220 189L1182 176L1140 181L1097 204L1058 215L1018 223L972 235L923 234L871 218L828 229L774 216Z' },
      ]} />
      <Lamp id={id} x={1371} y={318} spread={124} />
      <Steam id={id} x={1154} y={530} />
    </svg>
  )
}
