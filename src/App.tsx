import React from 'react'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { StoreProvider } from './context/StoreContext'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { ShopPage } from './pages/ShopPage'
import { CollectionsPage } from './pages/CollectionsPage'
import { CuratedCatalogPage } from './pages/CuratedCatalogPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ComparePage } from './pages/ComparePage'
import { WishlistPage } from './pages/WishlistPage'
import { SearchPage } from './pages/SearchPage'
import { OurStoryPage } from './pages/OurStoryPage'
import { PhilosophyPage } from './pages/PhilosophyPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { JournalPage } from './pages/JournalPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OrderConfirmationPage } from './pages/OrderConfirmationPage'
import { TrackOrderPage } from './pages/TrackOrderPage'
import { AuthPage } from './pages/AuthPage'
import { AccountPage } from './pages/AccountPage'
import { ContactPage } from './pages/ContactPage'
import { FaqPage } from './pages/FaqPage'
import { LegalPage } from './pages/LegalPage'

const NotFoundPage: React.FC = () => (
  <div className="pt-36 pb-28 px-4 text-center max-w-2xl mx-auto">
    <p className="font-ui text-xs tracking-[0.2em] text-[#8A8984] uppercase">404 — ABSOLUTE VOID</p>
    <h1 className="mt-4 font-display text-5xl sm:text-6xl">Page Not Found.</h1>
    <p className="mt-4 text-[#55544F]">
      Even by USELESS™ standards, this URL holds too little content.
    </p>
    <Link
      to="/"
      className="mt-8 inline-block bg-[#171717] px-6 py-4 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
    >
      Return Home →
    </Link>
  </div>
)

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              {/* 01-10: Discovery & Commerce */}
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/new-arrivals" element={<CuratedCatalogPage mode="new-arrivals" />} />
              <Route path="/best-sellers" element={<CuratedCatalogPage mode="best-sellers" />} />
              <Route path="/limited-edition" element={<CuratedCatalogPage mode="limited-edition" />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/search" element={<SearchPage />} />

              {/* 11-14: Editorial */}
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="/philosophy" element={<PhilosophyPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/journal" element={<JournalPage />} />

              {/* 15-20: Cart & Demo Checkout & Optional Account */}
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/account" element={<AccountPage />} />

              {/* 21-26: Support & Legal */}
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="/shipping-returns" element={<LegalPage type="shipping" />} />
              <Route path="/refund-policy" element={<LegalPage type="refund" />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  )
}

export default App
