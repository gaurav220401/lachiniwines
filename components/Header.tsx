'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { LOGO_URL } from '@/lib/wines';
import { ShoppingBag, User, Sparkles, Menu, X, Search } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSommelier: () => void;
  onOpenAccount: () => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export default function Header({
  cartCount,
  onOpenCart,
  onOpenSommelier,
  onOpenAccount,
  activeNav,
  setActiveNav,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'shop', label: 'Shop' },
    { id: 'place', label: 'Place' },
    { id: 'wines', label: 'Wines' },
    { id: 'events', label: 'Events' },
    { id: 'visit', label: 'Visit' },
    { id: 'wine-club', label: 'Wine Club' },
  ];

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);

    // Scroll to section if on home page
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-[#F9F7F2]/95 backdrop-blur-md text-[#4A0E0E] sticky top-0 z-40 border-b border-[#EBE8E0] transition-colors duration-300">
      <nav className="flex justify-between items-center w-full px-4 sm:px-8 py-5 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <div className="flex items-center">
          <button
            onClick={() => handleNavClick('hero')}
            className="block focus:outline-none text-left"
            id="brand-logo-button"
          >
            <div className="relative h-10 w-44 sm:w-52">
              <Image
                src={LOGO_URL}
                alt="Lachini Vineyards Logo"
                fill
                className="object-contain object-left"
                referrerPolicy="no-referrer"
                priority
              />
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-7">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`font-['Manrope'] text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 relative py-1 ${
                activeNav === item.id
                  ? 'text-[#B89B5E] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#B89B5E]'
                  : 'text-[#3E3E3E] hover:text-[#4A0E0E]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* Sommelier AI Assistant button */}
          <button
            onClick={onOpenSommelier}
            id="header-sommelier-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-['Manrope'] font-semibold tracking-wider uppercase border border-[#B89B5E] text-[#4A0E0E] hover:bg-[#B89B5E] hover:text-white transition-all shadow-xs"
            title="Ask AI Cellar Master Sommelier"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B89B5E] hover:text-white" />
            <span className="hidden sm:inline">AI Sommelier</span>
          </button>

          {/* User Account */}
          <button
            onClick={onOpenAccount}
            id="header-user-account-btn"
            className="p-2 text-[#4A0E0E] hover:text-[#B89B5E] transition-colors"
            title="Account & Reservations"
          >
            <User className="w-5 h-5 stroke-[1.5]" />
          </button>

          {/* Cart Icon with badge */}
          <button
            onClick={onOpenCart}
            id="header-cart-btn"
            className="relative p-2 text-[#4A0E0E] hover:text-[#B89B5E] transition-colors"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-[#B89B5E] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full leading-none">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="lg:hidden p-2 text-[#4A0E0E] hover:text-[#B89B5E]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F9F7F2] border-b border-[#EBE8E0] px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-['Manrope'] text-sm uppercase tracking-[0.2em] py-2 border-b border-[#EBE8E0]/60 ${
                  activeNav === item.id
                    ? 'text-[#B89B5E] font-bold'
                    : 'text-[#3E3E3E] hover:text-[#4A0E0E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
