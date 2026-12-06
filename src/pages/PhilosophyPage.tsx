import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { KineticText } from '../components/animations/KineticText'

const THESES = [
  {
    num: 'I',
    heading: 'Form follows nothing.',
    copy: 'Louis Sullivan claimed form ever follows function. USELESS™ proves that when function is gently removed, form stands taller, quieter, and far funnier.'
  },
  {
    num: 'II',
    heading: 'Luxury is unhurried stillness.',
    copy: 'True opulence is not twenty-four features packed into titanium—it is owning a silent alarm clock that refuses to wake you up.'
  },
  {
    num: 'III',
    heading: 'Buy nothing, get everything.',
    copy: 'Because all items are fictional demonstrations, your wallet stays completely untouched while your imagination collects the entire gallery.'
  },
  {
    num: 'IV',
    heading: 'No gatekeeping. No login walls.',
    copy: 'Every artifact, dossier, wishlist, and comparison table is open to the public without registration or tracking.'
  }
]

export const PhilosophyPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[#171717]/15 pb-10">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            THE NON-UTILITY MANIFESTO
          </p>
          <KineticText
            as="h1"
            text="Our Philosophy"
            className="mt-3 font-display text-4xl sm:text-7xl leading-none"
          />
          <p className="mt-5 max-w-2xl font-display italic text-2xl text-[#4E4D48]">
            "An object that does nothing can never break, never become obsolete, and never disappoint your expectations."
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {THESES.map((t) => (
            <div key={t.num} className="border border-[#171717]/15 bg-[#FAF8F2] p-8 sm:p-10">
              <div className="font-ui text-xs tracking-[0.2em] text-[#8A8984] uppercase">
                THESIS {t.num}
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight">{t.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-[#55544F]">{t.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-[#171717] p-8 sm:p-12 text-[#F4F1E8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-ui text-[11px] tracking-[0.2em] text-[#B6F33A] uppercase">
              TEST THE THESIS
            </p>
            <h3 className="mt-2 font-display text-3xl">Experience our interactive Motion Lab.</h3>
          </div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 bg-[#B6F33A] px-6 py-4 font-ui text-xs font-semibold tracking-[0.16em] text-[#171717] uppercase hover:bg-[#C8FA5E]"
          >
            <span>Open The Experience</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
