import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const projectIndex = projects.findIndex((p) => p.slug === slug)
  if (projectIndex === -1) notFound()

  const project = projects[projectIndex]
  const nextProject = projects[(projectIndex + 1) % projects.length]

  return (
    <main className="bg-black pt-[54px] text-white">
      {/* Full-width hero image with overlaid H1 + 2-line synopsis */}
      <section className="relative h-[75vh] min-h-[480px] w-full overflow-hidden bg-neutral-950">
        <img
          src={project.image}
          alt={project.alt}
          className="h-full w-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-12 md:px-8 md:pb-16">
          <h1 className="mb-4 font-sans text-[44px] leading-[1.05] font-normal text-white sm:text-[68px] lg:text-[90px]">
            {project.title}
          </h1>
          <p className="max-w-[680px] font-sans text-[18px] leading-[1.4] text-white/85 md:text-[21px]">
            {project.synopsis}
          </p>
        </div>
      </section>

      {/* 3-column metadata row */}
      <section className="mx-auto max-w-[1600px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-8 border-y border-white/15 py-8 sm:grid-cols-3">
          <div>
            <p className="mb-2 font-mono text-[14px] uppercase text-white/50">
              CLIENT
            </p>
            <p className="font-mono text-[16px] uppercase text-white">
              {project.client}
            </p>
          </div>
          <div>
            <p className="mb-2 font-mono text-[14px] uppercase text-white/50">
              ROLE
            </p>
            <p className="font-mono text-[16px] uppercase text-white">
              {project.role}
            </p>
          </div>
          <div>
            <p className="mb-2 font-mono text-[14px] uppercase text-white/50">
              YEARS
            </p>
            <p className="font-mono text-[16px] uppercase text-white">
              {project.year}
            </p>
          </div>
        </div>
      </section>

      {/* Film reel + multi-image gallery */}
      <section className="mx-auto flex max-w-[1600px] flex-col gap-8 px-5 pb-24 md:px-8 md:pb-32">
        <div className="overflow-hidden rounded-[10px] bg-neutral-950">
          <video
            className="aspect-video w-full object-cover"
            controls
            muted
            loop
            playsInline
            poster={project.image}
          >
            <source src={project.video} type="video/mp4" />
          </video>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {project.gallery.map((src, idx) => (
            <div
              key={`${project.slug}-gallery-${idx}`}
              className="overflow-hidden rounded-[10px] bg-neutral-950"
            >
              <img
                src={src}
                alt={`${project.title} still ${idx + 1}`}
                loading="lazy"
                className="h-[340px] w-full object-cover md:h-[480px]"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-10">
          <Link
            href="/works"
            className="font-mono text-[16px] uppercase text-white/70 transition-colors hover:text-white"
          >
            ← ALL WORKS
          </Link>
          <Link
            href={`/works/${nextProject.slug}`}
            className="font-mono text-[16px] uppercase text-white transition-colors hover:text-[#E5E7EB]"
          >
            NEXT: {nextProject.title} ↗
          </Link>
        </div>
      </section>
    </main>
  )
}
