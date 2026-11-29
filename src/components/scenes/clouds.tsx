type CloudLayer = {
  x: number
  y: number
  scale?: number
  clip: string
  distance: 'near' | 'far'
}

const farSilhouette = 'M-198-2C-178-10-159-11-145-11S-105-26-86-23-62-33-37-26-8-29 8-22 36-25 58-14 83-18 99-8 141-5 167 8C123 11 89 4 59 10S2 19-31 12-78 14-111 9-172 7-198-2Z'
const nearSilhouette = 'M-170 8C-150-8-129-7-113-13S-84-37-61-29-31-32-10-30 17-55 39-42 59-35 69-27 98-32 113-17 148-18 160-3 183-2 196 10C160 20 125 10 100 18S52 26 24 22-24 32-52 21-92 25-116 16-149 17-170 8Z'
const trailingVapour = 'M-210 7C-177-2-143 0-116 5C-80-9-54-8-24 0C1-10 29-10 55-3C89-6 109 1 133 9C104 16 75 12 46 15C12 11-4 22-37 15C-62 22-90 13-122 15C-164 14-195 14-210 7Z'

/** Cloud banks are composited beneath foreground shutters, foliage and ridgelines. */
export function Clouds({ id, layers }: { id: string; layers: CloudLayer[] }) {
  return (
    <g>
      <defs>
        <filter id={`${id}-mist-density`} x="-20%" y="-85%" width="140%" height="270%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8 5" result="vapour" />
          <feTurbulence type="fractalNoise" baseFrequency=".016 .032" numOctaves="3" seed="7" result="density" />
          <feColorMatrix in="density" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.6 0 0 0 -.19" result="texture" />
          <feComposite in="vapour" in2="texture" operator="in" />
        </filter>
        <linearGradient id={`${id}-mist-tone`} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--scene-cloud-light)" />
          <stop offset=".54" stopColor="var(--scene-cloud-light)" stopOpacity=".82" />
          <stop offset="1" stopColor="var(--scene-cloud-shadow)" stopOpacity=".05" />
        </linearGradient>
        <filter id={`${id}-mist-edge`}>
          <feGaussianBlur stdDeviation="9" />
          <feComponentTransfer><feFuncA type="table" tableValues="0 0 0 .72 1" /></feComponentTransfer>
        </filter>
        {layers.map(({ distance, clip }) => (
          <mask key={distance} id={`${id}-sky-${distance}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="864">
            <path d={clip} fill="white" filter={`url(#${id}-mist-edge)`} />
          </mask>
        ))}
      </defs>
      {layers.map(({ distance, x, y, scale = 1 }) => (
        <g key={distance} mask={`url(#${id}-sky-${distance})`}>
          <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <g className={`scene-cloud scene-cloud-${distance}`} aria-hidden="true">
              <g fill={`url(#${id}-mist-tone)`} filter={`url(#${id}-mist-density)`}>
                <path d={distance === 'near' ? nearSilhouette : farSilhouette} />
                <path d={trailingVapour} transform="translate(-46 15)" opacity=".47" />
              </g>
            </g>
          </g>
        </g>
      ))}
    </g>
  )
}
