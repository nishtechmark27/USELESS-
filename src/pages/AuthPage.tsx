import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { KineticText } from '../components/animations/KineticText'

export const AuthPage: React.FC = () => {
  const { demoAccount, signInDemo, signOutDemo } = useStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter a display name and valid demo email.')
      return
    }
    setError('')
    signInDemo(name, email)
    navigate('/account')
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-xl">
        <div className="border border-[#171717] bg-[#B6F33A] p-4 text-xs sm:text-sm">
          <strong className="font-ui uppercase tracking-[0.12em]">100% OPTIONAL DEMO:</strong>{' '}
          USELESS™ never requires login. All products, cart, wishlist, and checkout demos work publicly without signing in.
        </div>

        <div className="mt-8 border border-[#171717]/20 bg-[#FAF8F2] p-8 sm:p-10">
          <KineticText
            as="h1"
            text="Optional Demo Access"
            className="font-display text-3xl sm:text-5xl leading-none"
          />

          {demoAccount ? (
            <div className="mt-6 space-y-5">
              <div className="border border-[#171717]/20 bg-[#F4F1E8] p-4">
                <div className="font-ui text-xs text-[#8A8984] uppercase">Signed in locally as</div>
                <div className="mt-1 font-display text-2xl">{demoAccount.name}</div>
                <div className="text-sm text-[#55544F]">{demoAccount.email}</div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/account"
                  className="inline-flex items-center gap-2 bg-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
                >
                  <span>Open Demo Account</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={signOutDemo}
                  className="border border-[#171717]/30 px-5 py-3 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#EAE5D7] cursor-pointer"
                >
                  Sign Out Demo
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="auth-name" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                  Fictional Alias
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Distinguished Nobody"
                  className="w-full border border-[#171717]/30 bg-[#F4F1E8] px-4 py-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="auth-email" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                  Demo Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nobody@useless.demo"
                  className="w-full border border-[#171717]/30 bg-[#F4F1E8] px-4 py-3 text-sm"
                />
              </div>
              {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
              <button
                type="submit"
                className="w-full bg-[#171717] py-4 font-ui text-xs tracking-[0.18em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] border border-[#171717] transition-colors cursor-pointer"
              >
                Enter Optional Demo Profile →
              </button>
              <div className="flex items-center gap-2 pt-2 text-xs text-[#8A8984]">
                <ShieldCheck className="h-4 w-4" />
                <span>Stored strictly in your browser localStorage. No server authentication.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
