'use client'

import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { faqs } from '@/data/projects'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-8 md:py-36">
      <div className="mb-16 md:mb-20">
        <p className="mb-8 font-mono text-[14px] leading-[1.2] uppercase text-white/75 md:mb-10 md:text-[16px]">
          FAQ
        </p>
        <h3 className="max-w-[780px] font-sans text-[32px] leading-[1.2] font-normal text-white md:text-[51px]">
          Answers to the questions clients ask most.
        </h3>
      </div>

      <div className="mx-auto max-w-[780px] divide-y divide-white/15 border-b border-white/15">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={item.question} className="py-6">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
              >
                <h6 className="font-sans text-[18px] leading-[1.4] font-normal text-white md:text-[21px]">
                  {item.question}
                </h6>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="shrink-0 text-white/80"
                >
                  <ChevronDown className="h-5 w-5" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 pr-8 font-mono text-[14px] leading-[1.5] uppercase text-white/65 md:text-[16px]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
