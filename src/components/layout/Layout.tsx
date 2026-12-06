import React from 'react'
import { FloatingNavbar } from '../navbar/FloatingNavbar'
import { Footer } from '../footer/Footer'
import { CartDrawer } from '../cart/CartDrawer'
import { FlyToCartOverlay } from '../animations/FlyToCartOverlay'
import { CustomCursor } from '../animations/CustomCursor'
import { Preloader } from '../animations/Preloader'
import { SmoothScrollProvider } from '../animations/SmoothScrollProvider'

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-[#F4F1E8] text-[#171717] paper-grain selection:bg-[#B6F33A] selection:text-[#171717]">
        <Preloader />
        <CustomCursor />
        <FlyToCartOverlay />
        <FloatingNavbar />
        <CartDrawer />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  )
}
