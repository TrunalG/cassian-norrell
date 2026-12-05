'use client'

import { SplitBlurText } from '@/components/SplitBlurText'

export function BehindTheWork() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1600px] px-5 pt-24 pb-28 md:px-8 md:pt-32 md:pb-40"
    >
      <p className="mb-8 font-mono text-[13px] leading-[1.2] uppercase tracking-[0.04em] text-white/75 md:mb-10 md:text-[14px]">
        BEHIND THE WORK
      </p>

      <h3 className="max-w-[1440px] font-sans text-[30px] leading-[1.22] font-normal tracking-[-0.02em] text-white sm:text-[42px] md:text-[54px] lg:text-[62px]">
        <SplitBlurText
          mode="scroll"
          text="Norrell is a California-based cinematographer and director. He works as a cinematographer, director, or in a combined role depending on the project, bringing a distinct visual signature to each one, with story-building at the heart of his work."
        />
      </h3>
    </section>
  )
}
