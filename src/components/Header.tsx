'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#1e3a5f] text-white sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <svg className="w-8 h-8 text-[#f97316]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-bold text-xl">Shipper Verified</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/carriers" className="hover:text-[#f97316] transition">
              Find Carriers
            </Link>
            <Link href="/verify" className="hover:text-[#f97316] transition">
              Get Verified
            </Link>
            <Link href="/about" className="hover:text-[#f97316] transition">
              About
            </Link>
            <Link
              href="/dashboard"
              className="bg-[#f97316] hover:bg-[#ea580c] px-4 py-2 rounded-lg font-semibold transition"
            >
              Shipper Login
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/carriers" className="block py-2 hover:text-[#f97316]">
              Find Carriers
            </Link>
            <Link href="/verify" className="block py-2 hover:text-[#f97316]">
              Get Verified
            </Link>
            <Link href="/about" className="block py-2 hover:text-[#f97316]">
              About
            </Link>
            <Link
              href="/dashboard"
              className="block bg-[#f97316] hover:bg-[#ea580c] px-4 py-2 rounded-lg font-semibold text-center"
            >
              Shipper Login
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
