'use client'

import Link from 'next/link'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useState } from 'react'
import { services } from '@/data/projects'

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 })
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 })

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(event.clientX)
    mouseY.set(event.clientY)
  }

  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-8 md:py-36">
      <div className="mb-16 md:mb-24">
        <p className="mb-8 font-mono text-[14px] leading-[1.2] uppercase text-white/75 md:mb-10 md:text-[16px]">
          OUR SERVICES
        </p>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[780px] font-sans text-[30px] leading-[1.25] font-normal text-white sm:text-[42px] md:text-[51px]"
        >
          From script to final master, we handle every frame. We offer
          comprehensive production services tailored to your project&apos;s
          scale.
        </motion.h3>
      </div>

      {/* Full-width vertical stack with cursor-following floating image */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
        className="relative divide-y divide-white/15 border-y border-white/15"
      >
        {services.map((service, idx) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href="/contact"
              onMouseEnter={(event) => {
                mouseX.set(event.clientX)
                mouseY.set(event.clientY)
                setHoveredIndex(idx)
              }}
              className="group relative block px-4 py-8 transition-colors duration-300 hover:bg-white md:px-6 md:py-10"
            >
              <div className="relative z-10 max-w-[640px]">
                <h4 className="mb-3 font-sans text-[26px] leading-[1.3] font-normal text-white transition-colors duration-300 group-hover:text-black md:text-[38px]">
                  {service.title}
                </h4>
                <p className="font-mono text-[14px] leading-[1.4] uppercase text-white/65 transition-colors duration-300 group-hover:text-black/75 md:text-[16px]">
                  {service.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}

        {/* Cursor-following preview image */}
        <AnimatePresence>
          {hoveredIndex !== null && (
            <motion.div
              key="service-cursor-preview"
              style={{
                left: springX,
                top: springY,
                translateX: '-50%',
                translateY: '-50%',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed z-40 hidden h-[210px] w-[170px] overflow-hidden bg-neutral-900 shadow-2xl md:block"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={services[hoveredIndex].image}
                  src={services[hoveredIndex].image}
                  alt={services[hoveredIndex].title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
