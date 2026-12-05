'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { HERO_POSTER, SHOWREEL_VIDEO } from '@/data/projects'

function ShowreelContent() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const videoWidth = useTransform(
    scrollYProgress,
    [0.05, 0.72],
    ['34%', '96%'],
  )
  const videoRadius = useTransform(scrollYProgress, [0.05, 0.72], [10, 12])

  return (
    <section
      ref={sectionRef}
      className="relative h-[210vh] bg-black text-white"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-5 md:px-8">
        {/* Background text layer (z-10) so the zooming video (z-20) covers it */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between px-5 py-20 md:px-8 md:py-24">
          <h1 className="text-center font-sans text-[44px] leading-[1.05] font-normal tracking-[0em] text-white sm:text-[72px] lg:text-[90px]">
            THE HYPE IS REEL
          </h1>

          <h4 className="max-w-[740px] text-center font-sans text-[20px] leading-[1.35] font-normal text-white/90 md:text-[34px]">
            Our work is best experienced in motion.
            <br />
            Don’t forget to put on your headphones.
          </h4>
        </div>

        {/* Foreground zooming video layer (z-20) */}
        <motion.div
          style={{ width: videoWidth, borderRadius: videoRadius }}
          className="relative z-20 aspect-video min-w-[260px] max-w-[1520px] overflow-hidden bg-black shadow-2xl"
        >
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_POSTER}
          >
            <source src={SHOWREEL_VIDEO} type="video/mp4" />
          </video>
        </motion.div>
      </div>
    </section>
  )
}

export function ShowreelSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <section className="relative h-[210vh] bg-black text-white" />
    )
  }

  return <ShowreelContent />
}
