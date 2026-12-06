import React, { useState } from 'react'
import { Check, AlertCircle, Send } from 'lucide-react'
import { KineticText } from '../components/animations/KineticText'
import { IconMorphButton } from '../components/buttons/UselessButtons'

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('Existential Inquiry')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submitContact = () => {
    if (!name.trim() || !email.trim() || !email.includes('@') || message.trim().length < 5) {
      setError('Please enter your name, a valid email format, and a brief message (5+ chars).')
      return false
    }
    setError('')
    window.setTimeout(() => setSent(true), 1200)
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    submitContact()
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            CORRESPONDENCE DESK — SHADOW COMPANY
          </p>
          <KineticText
            as="h1"
            text="Contact Us"
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />
          <p className="mt-4 max-w-2xl text-base text-[#55544F]">
            Send a message into our conceptual inbox. This is a validated frontend demonstration form—no backend email is transmitted.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#171717]/15 bg-[#FAF8F2] p-6">
              <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                FICTIONAL ATELIER
              </div>
              <h2 className="mt-2 font-display text-2xl">Shadow Company</h2>
              <p className="mt-2 text-sm text-[#55544F]">
                Team ID: TEAM-26-0014
                <br />
                Room 00, Monument of Non-Utility
                <br />
                Available Monday–Friday, whenever nothing is urgent.
              </p>
            </div>
            <div className="border border-[#171717] bg-[#171717] p-6 text-[#F4F1E8]">
              <div className="font-ui text-[10px] tracking-[0.18em] text-[#B6F33A] uppercase">
                PRESS & CURATION
              </div>
              <p className="mt-2 text-sm text-[#B8B6AF]">
                press@useless.demo — For exhibition inquiries, museum loans of empty cubes, and philosophical complaints.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#171717]/20 bg-[#FAF8F2] p-6 sm:p-10">
            {sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#B6F33A] border border-[#171717]">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-3xl">Received into the Void.</h2>
                <p className="mt-2 text-sm text-[#55544F]">
                  Thank you, {name}. Your demo message was validated locally and ceremonially archived.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setName('')
                    setEmail('')
                    setMessage('')
                  }}
                  className="mt-6 border border-[#171717] px-5 py-2.5 font-ui text-xs uppercase hover:bg-[#171717] hover:text-[#F4F1E8] cursor-pointer"
                >
                  Send Another Demo Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cnt-name" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                      Name
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[#171717]/30 bg-[#F4F1E8] px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                      Email
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#171717]/30 bg-[#F4F1E8] px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cnt-subject" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                    Subject
                  </label>
                  <select
                    id="cnt-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border border-[#171717]/30 bg-[#F4F1E8] px-4 py-3 text-sm"
                  >
                    <option>Existential Inquiry</option>
                    <option>Missing Air in Air Box</option>
                    <option>Brick Placement Consultation</option>
                    <option>Frontend Demo Feedback</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cnt-msg" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="cnt-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-[#171717]/30 bg-[#F4F1E8] px-4 py-3 text-sm"
                  />
                </div>

                {error && (
                  <div role="alert" className="flex items-center gap-2 border border-red-700 bg-red-50 p-3 text-sm text-red-800">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <IconMorphButton
                  type="button"
                  label="Transmit Into Nothing →"
                  successLabel="TRANSMITTED!"
                  icon={<Send className="h-4 w-4" />}
                  onAction={submitContact}
                  className="w-full"
                />
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
