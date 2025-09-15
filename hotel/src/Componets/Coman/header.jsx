"use client"

import { useState, useEffect } from "react"

const Header = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [lastScrollY])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-black text-white transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Main Header */}
      <div className="flex items-center justify-between px-4 md:px-8 lg:px-12 py-4">
        {/* Logo */}
        <div className="text-xl md:text-2xl font-bold tracking-wider">NEOLITH</div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <a href="#sustainability" className="hover:text-gray-300 transition-colors">
            SUSTAINABILITY
          </a>
          <a href="#collections" className="hover:text-gray-300 transition-colors">
            COLOURS & COLLECTIONS
          </a>
          <a href="#spaces" className="hover:text-gray-300 transition-colors">
            SPACES
          </a>
          <a href="#buy" className="hover:text-gray-300 transition-colors">
            WHERE TO BUY
          </a>
          <a href="#live" className="hover:text-gray-300 transition-colors">
            LIVE NEOLITH
          </a>
          <a href="#professionals" className="hover:text-gray-300 transition-colors">
            PROFESSIONALS
          </a>
          <a href="#virtual" className="hover:text-gray-300 transition-colors">
            VIRTUAL SHOWROOM
          </a>
          <a href="#contact" className="hover:text-gray-300 transition-colors">
            CONTACT
          </a>
        </nav>

        {/* Right Side Icons & Login */}
        <div className="flex items-center space-x-4">
          {/* Globe Icon */}
          <button className="hidden md:block p-2 hover:bg-gray-800 rounded-full transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
              />
            </svg>
          </button>

          {/* Login Button */}
          <button className="hidden md:block border border-white px-4 py-2 text-sm font-medium tracking-wide hover:bg-white hover:text-black transition-colors">
            LOGIN
          </button>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 hover:bg-gray-800 rounded transition-colors" onClick={toggleMobileMenu}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-black border-t border-gray-800 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col py-4">
          <a
            href="#sustainability"
            className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors"
          >
            SUSTAINABILITY
          </a>
          <a
            href="#collections"
            className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors"
          >
            COLOURS & COLLECTIONS
          </a>
          <a href="#spaces" className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors">
            SPACES
          </a>
          <a href="#buy" className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors">
            WHERE TO BUY
          </a>
          <a href="#live" className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors">
            LIVE NEOLITH
          </a>
          <a
            href="#professionals"
            className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors"
          >
            PROFESSIONALS
          </a>
          <a
            href="#virtual"
            className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors"
          >
            VIRTUAL SHOWROOM
          </a>
          <a
            href="#contact"
            className="px-4 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors"
          >
            CONTACT
          </a>

          {/* Mobile Login & Globe */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-800 mt-2">
            <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
            </button>
            <button className="border border-white px-4 py-2 text-sm font-medium tracking-wide hover:bg-white hover:text-black transition-colors">
              LOGIN
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
