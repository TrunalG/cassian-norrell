import { SelectedWork } from '@/components/SelectedWork'

export default function WorksPage() {
  return (
    <main className="bg-black pt-28 text-white md:pt-36">
      <section className="mx-auto max-w-[1600px] px-5 pt-10 pb-6 md:px-8">
        <h1 className="max-w-[1200px] font-sans text-[44px] leading-[1.08] font-normal text-white sm:text-[68px] lg:text-[90px]">
          WE LISTEN. WE CRAFT. WE DELIVER.
        </h1>
      </section>
      <SelectedWork />
    </main>
  )
}
