'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

function LiveClock() {
  const [time, setTime] = useState('--:--:--')

  useEffect(() => {
    const formatTime = () => {
      const now = new Date()
      return now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'America/Los_Angeles',
      })
    }
    setTime(formatTime())
    const id = setInterval(() => setTime(formatTime()), 1000)
    return () => clearInterval(id)
  }, [])

  return <span>{time}</span>
}

export function FooterUpper() {
  return (
    <div className="bg-black text-white">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 pb-24 md:px-8 md:pt-28 md:pb-32">
        {/* Upper 3-column grid — scrolls normally with previous sections */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Col 1: MENU + SOCIAL */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[13px] uppercase text-white/45">MENU</p>
              <div className="flex flex-col gap-2 font-mono text-[15px] uppercase">
                <Link
                  href="/"
                  className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
                >
                  HOME ↗
                </Link>
                <Link
                  href="/works"
                  className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
                >
                  WORK ↗
                </Link>
                <Link
                  href="/about"
                  className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
                >
                  ABOUT ↗
                </Link>
                <Link
                  href="/contact"
                  className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
                >
                  CONTACT ↗
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-mono text-[13px] uppercase text-white/45">
                SOCIAL
              </p>
              <div className="flex flex-col gap-2 font-mono text-[15px] uppercase">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
                >
                  INSTAGRAM ↗
                </a>
                <a
                  href="https://vimeo.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
                >
                  VIMEO ↗
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
                >
                  LINKEDIN ↗
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: GET IN TOUCH */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[13px] uppercase text-white/45">
              GET IN TOUCH
            </p>
            <div className="flex flex-col gap-2 font-mono text-[15px] uppercase">
              <a
                href="mailto:hi@cassiannorrell.com"
                className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
              >
                HI@CASSIANNORRELL.COM ↗
              </a>
              <a
                href="tel:+12318790811"
                className="w-fit transition-colors hover:text-[#E5E7EB] hover:opacity-70"
              >
                +1 (231) 879 0811 ↗
              </a>
            </div>
          </div>

          {/* Col 3: Right-aligned identity */}
          <div className="flex flex-col items-start gap-2 md:items-end md:text-right">
            <div className="flex flex-wrap items-baseline gap-x-4 md:justify-end">
              <span className="font-mono text-[14px] uppercase text-white/75">
                CASSIAN NORRELL
              </span>
              <h4 className="font-sans text-[28px] leading-[1.1] font-normal text-white md:text-[38px]">
                DIRECTOR
              </h4>
            </div>
            <h4 className="max-w-[440px] font-sans text-[22px] leading-[1.2] font-normal text-white/95 md:text-[38px]">
              FILMS • COMMERCIALS • NARRATIVE
            </h4>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FooterSticky() {
  return (
    <footer className="sticky bottom-0 z-0 bg-black text-white">
      <div className="mx-auto max-w-[1600px] px-5 pt-4 pb-6 md:px-8">
        {/* Middle metadata row */}
        <div className="mb-4 grid grid-cols-1 gap-4 font-mono text-[14px] uppercase text-white/80 md:grid-cols-2 md:items-end md:text-[15px]">
          <div className="flex flex-col gap-1">
            <LiveClock />
            <span>CALIFORNIA, USA</span>
          </div>

          <div className="flex flex-col gap-1">
            <Link
              href="/legal/terms-of-service"
              className="w-fit transition-colors hover:text-white"
            >
              TERM OF USE ↗
            </Link>
            <Link
              href="/legal/privacy-policy"
              className="w-fit transition-colors hover:text-white"
            >
              PRIVACY POLICY ↗
            </Link>
          </div>
        </div>

        {/* Inverted marquee bar (aligned within container width) */}
        <div className="overflow-hidden bg-white py-2 text-black select-none">
          <div className="marquee-track flex w-max whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className="mr-12 font-sans text-[52px] leading-[1.08] font-normal tracking-[0em] md:text-[90px]"
              >
                CASSIAN NORRELL®
              </span>
            ))}
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-4 font-mono text-[13px] uppercase text-white/65">
          <span>© 2026 CASSIAN NORRELL</span>
        </div>
      </div>
    </footer>
  )
}
