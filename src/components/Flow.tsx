import { motion } from 'motion/react'
import { ease } from './motion'

/** Data-flow diagram: labelled stages joined by a wire with packets travelling along it. */
export function Flow({ steps, direction = 'horizontal', compact = false }: { steps: string[]; direction?: 'horizontal' | 'vertical'; compact?: boolean }) {
  const horizontal = direction === 'horizontal'
  return (
    <div className={`relative ${horizontal ? '' : 'pl-1'}`}>
      {/* wire */}
      <div className={`absolute bg-line ${horizontal ? 'left-0 right-0 top-[15px] h-px' : 'bottom-3 left-[7px] top-3 w-px'}`}>
        <motion.span
          className={`absolute bg-accent ${horizontal ? 'inset-y-0 left-0 w-full origin-left' : 'inset-x-0 top-0 h-full origin-top'}`}
          initial={horizontal ? { scaleX: 0 } : { scaleY: 0 }}
          whileInView={horizontal ? { scaleX: 1 } : { scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease }}
        />
        {[0, 1].map((k) => (
          <motion.span
            key={k}
            className={`absolute size-[5px] bg-fg ${horizontal ? '-top-[2px]' : '-left-[2px]'}`}
            animate={horizontal ? { left: ['0%', '100%'] } : { top: ['0%', '100%'] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'linear', delay: k * 1.8 }}
          />
        ))}
      </div>
      <ol className={horizontal ? `relative grid gap-6 ${compact ? 'grid-cols-5' : 'grid-cols-1 md:grid-cols-5'}` : 'relative space-y-4'}>
        {steps.map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease }}
            className={horizontal ? 'flex flex-col gap-4' : 'flex items-center gap-4'}
          >
            <span className={`grid shrink-0 place-items-center border border-fg bg-bg font-mono text-muted ${horizontal ? 'size-[31px] text-[11px]' : 'size-[15px] text-[0px]'}`}>
              {horizontal && String(i + 1).padStart(2, '0')}
            </span>
            <span className={horizontal ? (compact ? 'font-mono text-[10.5px] uppercase leading-snug tracking-[0.12em]' : 'vf vf-cond text-[24px] leading-[1.05]') : 'font-mono text-[11px] uppercase tracking-[0.14em]'}>
              {s}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
