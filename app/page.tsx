import { BehindTheWork } from '@/components/BehindTheWork'
import { FAQ } from '@/components/FAQ'
import { Hero } from '@/components/Hero'
import { SelectedWork } from '@/components/SelectedWork'
import { Services } from '@/components/Services'
import { ShowreelSection } from '@/components/ShowreelSection'
import { WhyChooseUs } from '@/components/WhyChooseUs'

export default function HomePage() {
  return (
    <main className="relative bg-black text-white">
      <Hero />
      <div className="relative z-10 bg-black">
        <BehindTheWork />
        <SelectedWork />
        <ShowreelSection />
        <WhyChooseUs />
        <Services />
        <FAQ />
      </div>
    </main>
  )
}
