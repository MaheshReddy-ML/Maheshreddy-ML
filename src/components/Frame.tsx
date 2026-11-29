import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { Scene, type SceneName } from './scenes/Scene'
import { easeInOut } from './motion'

export function Frame({
  scene,
  fig,
  caption,
}: {
  scene: SceneName
  fig: string
  caption: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { amount: 0.12 })
  const reduceMotion = useReducedMotion()

  return (
    <figure>
      <div ref={ref} className="relative aspect-video overflow-hidden bg-card">
        <Scene name={scene} active={visible && !reduceMotion} />
        {!reduceMotion && (
          <div className="pointer-events-none absolute inset-0 flex" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <motion.span
                key={i}
                className="h-full flex-1 origin-top bg-bg"
                initial={{ scaleY: 1 }}
                whileInView={{ scaleY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: easeInOut, delay: 0.1 + i * 0.07 }}
              />
            ))}
          </div>
        )}
        {['left-2 top-2 border-l border-t', 'right-2 top-2 border-r border-t', 'left-2 bottom-2 border-l border-b', 'right-2 bottom-2 border-r border-b'].map((corner) => (
          <span key={corner} className={`pointer-events-none absolute size-3 border-[#f1f0ec]/80 ${corner}`} aria-hidden="true" />
        ))}
      </div>
      <figcaption className="mt-3 flex justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
        <span className="text-fg">Fig. {fig}</span>
        <span className="text-right">{caption}</span>
      </figcaption>
    </figure>
  )
}
