import React from 'react'
import { Link } from 'react-router-dom'
import { KineticText } from '../components/animations/KineticText'

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'shipping' | 'refund'
}

const LEGAL_DATA = {
  privacy: {
    eyebrow: 'LEGAL DOCUMENT 01',
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Zero Server Data Collection',
        body: 'USELESS™ runs entirely as a standalone frontend application. We operate no backend servers, databases, or third-party tracking analytics.'
      },
      {
        heading: 'Local Browser Storage',
        body: 'Your shopping cart, wishlist, comparison list, and demo checkout orders are stored strictly inside your browser localStorage so your session persists across refreshes.'
      },
      {
        heading: 'No Mandatory Accounts',
        body: 'You are never required to create an account or disclose personal details to browse our catalog.'
      }
    ]
  },
  terms: {
    eyebrow: 'LEGAL DOCUMENT 02',
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Conceptual Demonstration Scope',
        body: 'Every product, price in INR, serial certificate, and order confirmation displayed on USELESS™ is a fictional creative work produced by Shadow Company (TEAM-26-OO13).'
      },
      {
        heading: 'Zero Commercial Obligation',
        body: 'Using the demo checkout does not form a binding contract, process a payment, or trigger shipment of physical bricks or air cubes.'
      }
    ]
  },
  shipping: {
    eyebrow: 'LEGAL DOCUMENT 03',
    title: 'Shipping & Returns',
    sections: [
      {
        heading: 'Imaginary Dispatch Timelines',
        body: 'Because no actual goods are sold, every demo order arrives instantaneously inside your browser imagination.'
      },
      {
        heading: 'Returning Nothing',
        body: 'Should you feel dissatisfied with a fictional quantity of air, simply empty your demo cart or clear localStorage.'
      }
    ]
  },
  refund: {
    eyebrow: 'LEGAL DOCUMENT 04',
    title: 'Refund Policy',
    sections: [
      {
        heading: '100% Refund of ₹0.00 Charged',
        body: 'Because USELESS™ never processes real payments or collects financial credentials, your refund balance is perpetually settled in full.'
      },
      {
        heading: 'Certificate Retention',
        body: 'You may retain full conceptual pride in any Certificate of Uselessness viewed on our product detail pages.'
      }
    ]
  }
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const doc = LEGAL_DATA[type]
  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            {doc.eyebrow}
          </p>
          <KineticText
            as="h1"
            text={doc.title}
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />
          <p className="mt-3 font-ui text-xs text-[#8A8984] uppercase">
            Effective 2026 • Shadow Company (TEAM-26-OO13)
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {doc.sections.map((s) => (
            <section key={s.heading} className="border border-[#171717]/15 bg-[#FAF8F2] p-6 sm:p-8">
              <h2 className="font-display text-2xl sm:text-3xl">{s.heading}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#55544F]">{s.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/shop"
            className="inline-block bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
          >
            Return to Catalog →
          </Link>
        </div>
      </div>
    </div>
  )
}
