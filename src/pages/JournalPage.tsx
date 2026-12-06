import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { articles } from '../data/articles'
import { KineticText } from '../components/animations/KineticText'

export const JournalPage: React.FC = () => {
  const [expandedSlug, setExpandedSlug] = useState<string>(articles[0].slug)

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            THE JOURNAL OF NON-UTILITY
          </p>
          <KineticText
            as="h1"
            text="Editorial Journal"
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#55544F]">
            Essays, industrial field notes, and dry reflections on designing luxury items with zero productivity.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {articles.map((article) => {
            const isOpen = expandedSlug === article.slug
            return (
              <article
                key={article.id}
                className="border border-[#171717]/15 bg-[#FAF8F2] p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 aspect-[16/11] overflow-hidden bg-[#EAE5D7]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                      <span className="bg-[#B6F33A] px-2.5 py-1 text-[#171717] font-semibold">
                        {article.category}
                      </span>
                      <span>{article.issue}</span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>

                    <h2 className="mt-4 font-display text-3xl sm:text-4xl leading-tight">
                      {article.title}
                    </h2>
                    <p className="mt-2 font-display italic text-lg text-[#55544F]">
                      {article.subtitle}
                    </p>
                    <p className="mt-4 text-sm sm:text-base text-[#3E3D39] leading-relaxed">
                      {article.excerpt}
                    </p>

                    {isOpen && (
                      <div className="mt-6 space-y-4 border-t border-[#171717]/15 pt-6 text-base leading-relaxed text-[#2F2E2A]">
                        {article.body.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                        <div className="pt-2 font-ui text-xs text-[#8A8984] uppercase tracking-[0.14em]">
                          By {article.author} • {article.readTime}
                        </div>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isOpen ? '' : article.slug)}
                        className="bg-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
                      >
                        {isOpen ? 'Collapse Essay' : 'Read Full Essay →'}
                      </button>
                      <Link
                        to="/shop"
                        className="inline-flex items-center gap-1.5 font-ui text-xs tracking-[0.14em] uppercase underline underline-offset-4"
                      >
                        <span>Shop Archive</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
