import { motion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { pageFor, wrap } from '../site'
import { ChapterLabels } from './ChapterLabels'
import { Frame } from './Frame'
import type { SceneName } from './scenes/Scene'
import { ProximityText, Scramble, ease, useReady } from './motion'

/** Typographic chapter opener shared by every page. */
export function PageIntro({
  n,
  meta,
  label,
  title,
  titleNode,
  intro,
  scene,
  fig,
  caption,
  aside,
  asideClass = scene ? 'md:col-span-6 md:col-start-7' : 'md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9',
  children,
}: {
  n: string
  meta?: string
  label: string
  title?: string
  titleNode?: ReactNode
  intro?: string
  scene?: SceneName
  fig?: string
  caption?: string
  aside?: ReactNode
  asideClass?: string
  children?: ReactNode
}) {
  const { pathname } = useLocation()
  const chapter = pageFor(pathname, true)
  const ready = useReady()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-7%'])
  const lift = useTransform(scrollYProgress, [0, 1], [0, -60])
  const show = (d: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease, delay: d },
  })

  return (
    <section ref={ref} className={`${wrap} relative flex min-h-[94svh] flex-col pb-16 pt-32 md:pt-36`}>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        <span className="flex items-center gap-4">
          <span className="text-accent">§ {n}</span>
          <Scramble text={label} delay={0.15} />
        </span>
        <Scramble text={meta ?? `Chapter ${n} of 06`} delay={0.3} className="hidden md:inline" />
      </div>

      <motion.h1 style={{ x }} className="vf mt-10 text-[clamp(60px,13.2vw,250px)] uppercase leading-[0.8] tracking-[-0.025em]">
        {titleNode ?? <ProximityText text={title ?? ''} delay={0.2} rest={[84, 600]} />}
      </motion.h1>

      <motion.div style={{ y: lift }} className="mt-auto grid items-end gap-12 pt-16 md:grid-cols-12">
        <div className="md:col-span-6 lg:col-span-5">
          {chapter && (
            <motion.p {...show(0.7)} className="mb-6 text-[21px] text-muted sm:text-[24px]">
              <ChapterLabels labels={chapter} showCodes />
            </motion.p>
          )}
          {intro && (
            <motion.p {...show(0.85)} className="max-w-[460px] text-[19px] leading-[1.55] text-fg/85 md:text-[21px]">
              {intro}
            </motion.p>
          )}
          {children && <motion.div {...show(1)}>{children}</motion.div>}
        </div>
        <motion.div {...show(0.6)} className={asideClass}>
          {aside ?? (scene && <Frame scene={scene} fig={fig ?? n} caption={caption ?? ''} />)}
        </motion.div>
      </motion.div>
    </section>
  )
}
