'use client'

import { motion } from 'motion/react'
import { HERO_POSTER, HERO_VIDEO } from '@/data/projects'
import { SplitBlurText } from '@/components/SplitBlurText'

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Cassian Norrell showreel"
      className="sticky top-0 z-0 h-svh min-h-[620px] w-full overflow-hidden bg-black text-white"
    >
      {/* Background looping video */}
      <video
        className="absolute inset-0 h-full w-full object-cover brightness-[0.75]"
        autoPlay
        muted
        loop
        playsInline
        poster={HERO_POSTER}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/75"
      />

      {/* Camera viewfinder 4-column vertical hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 inset-x-5 grid grid-cols-2 md:inset-x-8 md:grid-cols-4"
      >
        <div className="border-l border-white/15" />
        <div className="border-l border-white/15" />
        <div className="hidden border-l border-white/15 md:block" />
        <div className="hidden border-x border-white/15 md:block" />
      </div>

      {/* Centered translucent + crosshair badge (focal point) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white/15 text-[24px] font-light text-white backdrop-blur-sm"
      >
        +
      </div>

      {/* Bottom-left └ corner bracket */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-5 h-5 w-5 border-b border-l border-white/80 md:bottom-8 md:left-8"
      />

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-14 md:px-8 md:pb-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          {/* Left-aligned title + split subheading */}
          <div className="max-w-[820px]">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 font-sans text-[36px] leading-[1.1] font-normal tracking-[0em] text-white sm:text-[56px] lg:text-[74px]"
            >
              FILMS • COMMERCIALS • NARRATIVE
            </motion.h1>

            <p className="max-w-[560px] font-sans text-[18px] leading-[1.4] font-normal text-white/90 md:text-[21px]">
              <SplitBlurText
                mode="mount"
                text="Filmmaker and Director Creating Cinematic Stories for Brands and Artists"
              />
            </p>
          </div>

          {/* Right-aligned metadata */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start md:items-end md:text-right"
          >
            <h6 className="mb-2 font-sans text-[18px] leading-[1.4] font-normal text-white/80 md:text-[21px]">
              [EST 2K18]
            </h6>
            <h3 className="font-sans text-[36px] leading-[1.1] font-normal text-white md:text-[51px]">
              ©2026
            </h3>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
