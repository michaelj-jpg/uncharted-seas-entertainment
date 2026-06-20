"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-deep-ocean/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-4xl font-lavishly text-white hover:text-neon-green transition-colors">
          Uncharted Seas
        </Link>

        {/* Hamburger Menu Button */}
        <button 
          className="md:hidden text-white focus:outline-none p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            )}
          </svg>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Home</Link>
          <Link href="/live-events" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Live Events</Link>
          <Link href="/photography" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Photography</Link>
          <Link href="/weddings" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Weddings</Link>
          <Link href="/videos" className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Videos</Link>
          <Link href="/booking" className="text-3xl font-lavishly text-white hover:text-siren-red transition-colors font-medium">Book Us</Link>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-deep-ocean/95 backdrop-blur-md border-b border-white/10 flex flex-col items-center py-6 space-y-6">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Home</Link>
          <Link href="/live-events" onClick={() => setIsOpen(false)} className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Live Events</Link>
          <Link href="/photography" onClick={() => setIsOpen(false)} className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Photography</Link>
          <Link href="/weddings" onClick={() => setIsOpen(false)} className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Weddings</Link>
          <Link href="/videos" onClick={() => setIsOpen(false)} className="text-3xl font-lavishly text-white hover:text-neon-green transition-colors">Videos</Link>
          <Link href="/booking" onClick={() => setIsOpen(false)} className="text-3xl font-lavishly text-white hover:text-siren-red transition-colors font-medium">Book Us</Link>
        </nav>
      )}
    </header>
  );
}
