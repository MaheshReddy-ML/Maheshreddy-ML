import type { ChapterTranslations } from '../site'

export function ChapterLabels({
  labels,
  className = '',
  showCodes = false,
}: {
  labels: ChapterTranslations
  className?: string
  showCodes?: boolean
}) {
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-y-1 normal-case leading-snug tracking-normal ${showCodes ? 'gap-x-5' : 'gap-x-3'} ${className}`}>
      <span className="inline-flex items-baseline gap-1.5">
        {showCodes && <span aria-hidden="true" className="font-mono text-[.52em] tracking-wider">TE</span>}
        <span lang="te" className="font-te">{labels.te}</span>
      </span>
      <span className="inline-flex items-baseline gap-1.5">
        {showCodes && <span aria-hidden="true" className="font-mono text-[.52em] tracking-wider">DE</span>}
        <span lang="de" className="font-sans">{labels.de}</span>
      </span>
    </span>
  )
}
