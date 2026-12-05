import { btsGallery } from '@/data/projects'

export default function AboutPage() {
  return (
    <main className="bg-black pt-28 text-white md:pt-36">
      {/* ABOUT ME */}
      <section className="mx-auto max-w-[1600px] px-5 py-12 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <p className="font-mono text-[16px] uppercase text-white/60">
              ABOUT ME
            </p>
          </div>
          <div className="md:col-span-8">
            <h3 className="font-sans text-[28px] leading-[1.3] font-normal text-white md:text-[51px]">
              Cassian Norrell is a California-based cinematographer and
              director crafting atmospheric commercials, music videos, and
              narrative films with a distinct visual signature.
            </h3>
          </div>
        </div>
      </section>

      {/* ROLL */}
      <section className="mx-auto max-w-[1600px] border-t border-white/15 px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <p className="font-mono text-[16px] uppercase text-white/60">
              ROLL
            </p>
          </div>
          <div className="md:col-span-8">
            <p className="max-w-[760px] font-sans text-[20px] leading-[1.5] text-white/85 md:text-[26px]">
              Working seamlessly across directing, cinematography, or a
              combined role depending on the needs of the production, Norrell
              has collaborated with leading brands and cultural icons including
              The North Face, Jordan, UFC, Black Diamond, and SAQ—always placing
              story-building and emotional resonance at the heart of every
              frame.
            </p>
          </div>
        </div>
      </section>

      {/* BEHIND THE SCENES 9-photo gallery */}
      <section className="mx-auto max-w-[1600px] border-t border-white/15 px-5 py-16 pb-28 md:px-8 md:py-24">
        <p className="mb-10 font-mono text-[16px] uppercase text-white/60">
          BEHIND THE SCENES
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {btsGallery.map((src, idx) => (
            <div
              key={`bts-${idx}`}
              className="overflow-hidden rounded-[8px] bg-neutral-950"
            >
              <img
                src={src}
                alt={`Behind the scenes frame ${idx + 1}`}
                loading="lazy"
                className="h-[280px] w-full object-cover transition-transform duration-500 hover:scale-[1.03] md:h-[340px]"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
