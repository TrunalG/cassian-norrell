'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

interface SplitBlurTextProps {
  text: string
  className?: string
  mode?: 'mount' | 'scroll'
}

function ScrollChar({
  char,
  index,
  total,
  progress,
}: {
  char: string
  index: number
  total: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const start = (index / total) * 0.72
  const end = Math.min(1, start + 0.14)
  const opacity = useTransform(progress, [start, end], [0.16, 1])

  return (
    <motion.span style={{ opacity, display: 'inline-block', willChange: 'opacity' }}>
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  )
}

function ScrollRevealText({
  text,
  className = '',
}: {
  text: string
  className?: string
}) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 45%'],
  })

  const words = text.split(' ')
  const totalChars = text.length
  let runningIndex = 0

  return (
    <span ref={containerRef} className={className} aria-label={text}>
      {words.map((word, wIdx) => {
        const wordNode = (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {word.split('').map((char, cIdx) => {
              const current = runningIndex
              runningIndex += 1
              return (
                <ScrollChar
                  key={`${wIdx}-${cIdx}`}
                  char={char}
                  index={current}
                  total={totalChars}
                  progress={scrollYProgress}
                />
              )
            })}
          </span>
        )
        runningIndex += 1
        return (
          <span key={wIdx}>
            {wordNode}
            {wIdx < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </span>
  )
}

export function SplitBlurText({
  text,
  className = '',
  mode = 'scroll',
}: SplitBlurTextProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const words = text.split(' ')

  if (mode === 'mount') {
    let charCounter = 0
    return (
      <span className={className} aria-label={text}>
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {word.split('').map((char, cIdx) => {
              const delay = charCounter * 0.012
              charCounter += 1
              return (
                <motion.span
                  key={`${wIdx}-${cIdx}`}
                  initial={{ opacity: 0, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.55,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </motion.span>
              )
            })}
            {wIdx < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
    )
  }

  if (!mounted) {
    return (
      <span className={`${className} opacity-15`} aria-label={text}>
        {text}
      </span>
    )
  }

  return <ScrollRevealText text={text} className={className} />
}
