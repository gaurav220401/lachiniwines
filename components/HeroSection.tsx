'use client';

import React from 'react';

interface HeroSectionProps {
  onShopClick: () => void;
  onTastingClick: () => void;
}

export default function HeroSection({ onShopClick, onTastingClick }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#2A0002]">
      {/* Background Vineyard Photography with subtle scaling */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[12s] ease-out scale-105 hover:scale-100 opacity-80"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2070&auto=format&fit=crop')`
        }}
      />
      
      {/* Vineyard Dark Burgundy Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto py-20 flex flex-col items-center">
        {/* Est. Tagline */}
        <span className="font-['Manrope'] text-xs uppercase tracking-[0.4em] mb-4 text-[#F9F7F2]/90 font-medium">
          Since 2001
        </span>

        {/* Main Serif Display Headline */}
        <h1 className="font-['EB_Garamond'] text-4xl sm:text-6xl lg:text-7xl mb-8 italic font-normal leading-[1.15] text-[#F9F7F2] tracking-tight">
          Pinot Noir Worth Coveting.
        </h1>

        <p className="font-['Manrope'] text-sm sm:text-base text-[#F9F7F2]/80 max-w-xl mx-auto mb-10 font-light leading-relaxed">
          Crafted from hand-tended, biodynamic estate vines in the heart of Oregon&apos;s Chehalem Mountains. Experience low-intervention winemaking of rare balance and distinction.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-md">
          <button
            onClick={onShopClick}
            id="hero-shop-collection-btn"
            className="w-full sm:w-auto bg-[#4A0E0E] text-[#F9F7F2] px-9 py-4 font-['Manrope'] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B89B5E] hover:text-white transition-all border border-[#4A0E0E] shadow-md"
          >
            Shop Our Collection
          </button>
          <button
            onClick={onTastingClick}
            id="hero-book-tasting-btn"
            className="w-full sm:w-auto bg-transparent text-[#F9F7F2] px-9 py-4 font-['Manrope'] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F9F7F2] hover:text-[#4A0E0E] transition-all border border-[#F9F7F2]"
          >
            Book a Tasting
          </button>
        </div>

        {/* Vertical Accent Line & Region Badge */}
        <div className="mt-14 sm:mt-16 flex flex-col items-center">
          <div className="h-12 w-px bg-white/40 mb-4" />
          <p className="font-['Manrope'] text-[11px] tracking-[0.35em] text-[#F9F7F2]/85 uppercase font-medium">
            Chehalem Mountains | Willamette Valley
          </p>
        </div>
      </div>
    </section>
  );
}
