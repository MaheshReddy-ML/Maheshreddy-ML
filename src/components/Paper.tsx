import type { CSSProperties } from 'react'

/** A printed paper's first page, rendered in CSS. Always paper-white, in either theme. */
export function Paper({ title, venue, year, doi, className = '', style }: { title: string; venue: string; year: string; doi?: string | null; className?: string; style?: CSSProperties }) {
  const widths = [100, 96, 98, 92, 99, 94, 70]
  return (
    <div
      style={style}
      className={`flex aspect-[1/1.32] w-full flex-col bg-[#f7f6f2] p-[8%] text-[#0d0e10] shadow-[0_1px_0_rgba(0,0,0,0.06),0_40px_70px_-40px_rgba(0,0,0,0.45)] ${className}`}
    >
      <div className="flex justify-between font-mono text-[8px] uppercase tracking-[0.18em] opacity-60">
        <span>{venue}</span>
        <span>{year}</span>
      </div>
      <p className="mt-[10%] font-display text-[clamp(13px,1.45vw,21px)] leading-[1.12]" style={{ fontVariationSettings: "'wdth' 90, 'wght' 680" }}>
        {title}
      </p>
      <p className="mt-3 text-[10px]">Mahesh Reddy</p>
      <p className="mt-[8%] font-mono text-[7px] uppercase tracking-[0.2em] opacity-60">Abstract</p>
      <div className="mt-2 space-y-[5px]">
        {widths.map((w, i) => (
          <span key={i} className="block h-[3px] bg-[#0d0e10]/15" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="mt-[8%] grid flex-1 grid-cols-2 gap-[6%] overflow-hidden">
        {[0, 1].map((c) => (
          <div key={c} className="space-y-[5px]">
            {Array.from({ length: 14 }, (_, i) => (
              <span key={i} className="block h-[2px] bg-[#0d0e10]/10" style={{ width: `${88 + ((i * 7 + c * 3) % 12)}%` }} />
            ))}
          </div>
        ))}
      </div>
      {doi && <p className="mt-3 font-mono text-[7.5px] tracking-wider opacity-60">doi:{doi}</p>}
    </div>
  )
}
