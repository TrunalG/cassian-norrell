export default function ContactPage() {
  return (
    <main className="bg-black pt-28 text-white md:pt-36">
      <section className="mx-auto max-w-[1600px] px-5 py-14 pb-28 md:px-8 md:py-24">
        <h1 className="mb-20 max-w-[1200px] font-sans text-[40px] leading-[1.08] font-normal text-white sm:text-[64px] lg:text-[90px]">
          GOT A VISION? WE&apos;VE GOT CAFFEINE AND EMOTIONAL AVAILABILITY.
        </h1>

        <div className="flex flex-col gap-14 border-t border-white/15 pt-14">
          <div>
            <p className="mb-4 font-mono text-[16px] uppercase text-white/60">
              EMAIL ME
            </p>
            <a
              href="mailto:hi@cassiannorrell.com"
              className="inline-block font-sans text-[30px] leading-[1.1] font-normal text-white transition-colors hover:text-[#E5E7EB] sm:text-[54px] lg:text-[78px]"
            >
              hi@cassiannorrell.com
            </a>
          </div>

          <div>
            <p className="mb-4 font-mono text-[16px] uppercase text-white/60">
              CALL ME
            </p>
            <a
              href="tel:+12318790811"
              className="inline-block font-sans text-[30px] leading-[1.1] font-normal text-white transition-colors hover:text-[#E5E7EB] sm:text-[54px] lg:text-[78px]"
            >
              1 (231) 879 0811
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
