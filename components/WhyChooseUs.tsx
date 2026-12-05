'use client'

import { motion } from 'motion/react'
import { whyChooseUs } from '@/data/projects'

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-8 md:py-36">
      <div className="mb-16 md:mb-24">
        <p className="mb-8 font-mono text-[14px] leading-[1.2] uppercase text-white/75 md:mb-10 md:text-[16px]">
          WHY CHOOSE US
        </p>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[780px] font-sans text-[30px] leading-[1.25] font-normal text-white sm:text-[42px] md:text-[51px]"
        >
          We don&apos;t just shoot video. We craft cinematic experiences that
          elevate your brand and captivate your audience.
        </motion.h3>
      </div>

      {/* Shifted right: occupies columns 2 & 3 of a 3-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 md:gap-12">
        <div className="hidden md:block" />
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 md:col-span-2">
          {whyChooseUs.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-white/15 pt-6"
            >
              <span className="font-mono text-[14px] uppercase text-white/50">
                {item.number}
              </span>
              <h4 className="mt-5 mb-3 font-sans text-[26px] leading-[1.3] font-normal text-white md:text-[32px]">
                {item.title}
              </h4>
              <p className="font-mono text-[15px] leading-[1.4] uppercase text-white/70 md:text-[16px]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
