'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { LOGO_URL } from '@/lib/wines';
import { MapPin, Phone, Mail, Instagram, Facebook, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenSommelier: () => void;
}

export default function Footer({ onNavigate, onOpenSommelier }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#2A0002] text-[#F9F7F2] border-t border-[#B89B5E]/40 font-['Manrope']">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#B89B5E]/20">
          {/* Column 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="relative h-12 w-48 bg-[#F9F7F2]/90 p-2 border border-[#B89B5E]/40">
              <Image
                src={LOGO_URL}
                alt="Lachini Vineyards"
                fill
                className="object-contain p-1"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs text-[#F9F7F2]/70 leading-relaxed font-light">
              Crafting artisanal, biodynamically farmed Oregon Pinot Noir and estate wines since 2001. Chehalem Mountains AVA.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2 bg-[#4A0E0E] hover:bg-[#B89B5E] text-white transition-colors" title="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-[#4A0E0E] hover:bg-[#B89B5E] text-white transition-colors" title="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h4 className="font-['EB_Garamond'] text-xl text-[#B89B5E]">Explore The Estate</h4>
            <ul className="space-y-2 text-xs text-[#F9F7F2]/80 font-light">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#B89B5E] transition-colors">
                  Shop Wine Collection
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('wine-club')} className="hover:text-[#B89B5E] transition-colors">
                  Wine Club Membership
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('visit')} className="hover:text-[#B89B5E] transition-colors">
                  Book a Tasting Flight
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('people')} className="hover:text-[#B89B5E] transition-colors">
                  Our People & Founder Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('place')} className="hover:text-[#B89B5E] transition-colors">
                  Terroir & Jory Volcanic Soil
                </button>
              </li>
              <li>
                <button onClick={onOpenSommelier} className="text-[#B89B5E] hover:underline font-semibold flex items-center gap-1 mt-2">
                  Ask AI Sommelier
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Tasting Locations */}
          <div className="space-y-3">
            <h4 className="font-['EB_Garamond'] text-xl text-[#B89B5E]">Tasting Destinations</h4>
            <div className="text-xs text-[#F9F7F2]/80 space-y-3 font-light">
              <div>
                <strong className="block text-[#F9F7F2] font-semibold">Estate Villa & Vineyard</strong>
                <span>18225 NE Calkins Lane, Newberg, OR 97132</span>
                <span className="block text-[10px] text-[#B89B5E] mt-0.5">Thu - Mon (11 AM - 5 PM)</span>
              </div>
              <div>
                <strong className="block text-[#F9F7F2] font-semibold">Tualatin Winery Lounge</strong>
                <span>21455 SW Oregon St, Tualatin, OR 97140</span>
                <span className="block text-[10px] text-[#B89B5E] mt-0.5">Wed - Sun (12 PM - 7 PM)</span>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="font-['EB_Garamond'] text-xl text-[#B89B5E]">Vintage Dispatch</h4>
            <p className="text-xs text-[#F9F7F2]/70 font-light">
              Subscribe to receive private allocations, winemaking notes from Ron Lachini, and VIP event invitations.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#4A0E0E] border border-[#B89B5E] text-xs text-[#B89B5E] flex items-center gap-2">
                <Check className="w-4 h-4" /> You are subscribed to the Dispatch.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-[#4A0E0E] border border-[#B89B5E]/40 text-white p-2.5 text-xs focus:outline-none focus:border-[#B89B5E] placeholder:text-white/40"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#B89B5E] text-white text-xs uppercase tracking-widest font-bold hover:bg-[#F9F7F2] hover:text-[#4A0E0E] transition-colors"
                >
                  Join Mailing List
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F9F7F2]/60 font-light">
          <p>© {new Date().getFullYear()} Lachini Vineyards. All Rights Reserved.</p>
          <p className="text-[#B89B5E]">Please Drink Responsibly • Must be 21+ to purchase</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Shipping & Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
