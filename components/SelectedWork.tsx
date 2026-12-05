'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { projects, type Project } from '@/data/projects'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleMouseEnter = () => {
    const video = videoRef.current
    if (!video) return
    video.play().catch(() => {})
  }

  const handleMouseLeave = () => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    video.currentTime = 0
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/works/${project.slug}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative block h-[320px] w-full overflow-hidden rounded-[10px] bg-neutral-950 sm:h-[440px] lg:h-[600px]"
      >
        {/* Primary still image */}
        <img
          src={project.image}
          alt={project.alt}
          loading={index < 2 ? 'eager' : 'lazy'}
          className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
        />

        {/* Project hover video */}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={project.image}
          className="absolute inset-0 h-full w-full scale-[1.03] object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
        >
          <source src={project.video} type="video/mp4" />
        </video>

        {/* Subtle dark gradient on hover for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/30" />

        {/* 4 white L-shaped corner brackets on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-5 left-5 h-5 w-5 border-t border-l border-white opacity-0 transition-all duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-5 right-5 h-5 w-5 border-t border-r border-white opacity-0 transition-all duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b border-l border-white opacity-0 transition-all duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-5 h-5 w-5 border-r border-b border-white opacity-0 transition-all duration-300 group-hover:opacity-100"
        />

        {/* Centered translucent + badge on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center bg-white/15 text-[24px] font-light text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
        >
          +
        </div>

        {/* Bottom-left title + bottom-right client revealed on hover */}
        <div className="pointer-events-none absolute inset-x-6 bottom-6 flex items-end justify-between opacity-0 transition-all duration-300 group-hover:opacity-100 md:inset-x-8 md:bottom-8">
          <h3 className="font-sans text-[24px] leading-[1.2] font-normal text-white md:text-[38px]">
            {project.title}
          </h3>
          <span className="font-mono text-[14px] uppercase text-white/90 md:text-[16px]">
            {project.client}
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

export function SelectedWork() {
  return (
    <section
      id="works"
      className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mb-10 flex items-baseline justify-between border-b border-white/15 pb-5">
        <h4 className="font-sans text-[28px] leading-[1.4] font-normal text-white md:text-[38px]">
          Selected Work
        </h4>
        <span className="font-mono text-[16px] uppercase text-white/60">
          [12]
        </span>
      </div>

      <div className="flex flex-col gap-6 md:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
