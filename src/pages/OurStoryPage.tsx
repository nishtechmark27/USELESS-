import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { KineticText } from '../components/animations/KineticText'
import { MarqueeTicker } from '../components/common/MarqueeTicker'

const TIMELINE = [
  {
    year: '2024',
    title: 'The Unfinished Prototype',
    desc: 'Shadow Company founders assembled an empty walnut frame and stared at a blank wall for three hours. Nobody suggested adding a print.'
  },
  {
    year: '2025',
    title: 'Lab Calibration of Non-Utility',
    desc: 'We launched the first Useless Meter™ benchmark to verify that every object released under USELESS™ offers 0% productivity gain.'
  },
  {
    year: '2026',
    title: 'The Permanent Archive',
    desc: 'Thirty sculptural objects—spanning clay bricks, invisible water, aero carbon hardware, and silent clocks—now live online for public contemplation without logins or barriers.'
  }
]

export const OurStoryPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-32">
      <section className="px-4 sm:px-8 pb-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            ABOUT SHADOW COMPANY — TEAM-26-OO13
          </p>
          <KineticText
            as="h1"
            text="We build extraordinary things that refuse to help."
            className="mt-4 font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] max-w-5xl"
          />
          <p className="mt-6 max-w-2xl text-lg text-[#55544F] leading-relaxed">
            USELESS™ began as an architectural rebellion against hyper-optimized consumer culture. Created by Shadow Company as a conceptual luxury design experiment, every object celebrates craft stripped entirely of obligation.
          </p>
        </div>
      </section>

      <MarqueeTicker dark />

      <section className="bg-[#171717] text-[#F4F1E8] py-20 sm:py-24 px-4 sm:px-8" data-theme="dark">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img
              src="/images/products/luxury-empty-frame.jpg"
              alt="Luxury Empty Frame in gallery"
              className="w-full border border-[#F4F1E8]/20 object-cover aspect-[4/3.5]"
            />
          </div>
          <div className="lg:col-span-6 space-y-8">
            <span className="inline-block bg-[#B6F33A] px-3 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] text-[#171717] uppercase">
              CHRONOLOGY OF FUTILITY
            </span>
            {TIMELINE.map((item) => (
              <div key={item.year} className="border-t border-[#F4F1E8]/15 pt-5">
                <div className="font-ui text-xs tracking-[0.18em] text-[#B6F33A]">{item.year}</div>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl">{item.title}</h2>
                <p className="mt-2 text-sm sm:text-base text-[#B8B6AF] leading-relaxed">{item.desc}</p>
              </div>
            ))}
            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                to="/philosophy"
                className="inline-flex items-center gap-2 bg-[#B6F33A] px-6 py-3.5 font-ui text-xs font-semibold tracking-[0.16em] text-[#171717] uppercase hover:bg-[#C8FA5E]"
              >
                <span>Read Our Philosophy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border border-[#F4F1E8]/30 px-6 py-3.5 font-ui text-xs tracking-[0.16em] uppercase hover:border-[#B6F33A]"
              >
                <span>Explore 30 Objects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
