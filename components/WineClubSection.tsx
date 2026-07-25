'use client';

import React, { useState } from 'react';
import { WINE_CLUB_TIERS } from '@/lib/wines';
import { Check, Star, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';

interface WineClubSectionProps {
  onJoinTier: (tierName: string) => void;
}

export default function WineClubSection({ onJoinTier }: WineClubSectionProps) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  return (
    <section id="wine-club" className="py-24 bg-[#4A0E0E] text-[#F9F7F2] relative overflow-hidden">
      {/* Background Decorative Graphic */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full border border-[#B89B5E]/20 pointer-events-none" />
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full border border-[#B89B5E]/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-['Manrope'] text-xs uppercase tracking-[0.4em] text-[#B89B5E] mb-3 block font-semibold">
            The Lachini Society
          </span>
          <h2 className="font-['EB_Garamond'] text-4xl sm:text-6xl italic font-normal mb-6 text-[#F9F7F2]">
            Join the Inner Circle.
          </h2>
          <div className="w-16 h-px bg-[#B89B5E] mx-auto mb-6" />
          <p className="font-['Manrope'] text-sm sm:text-base text-[#F9F7F2]/80 leading-relaxed font-light">
            Become a member of our family allocation. Experience priority access to single-block reserve bottlings, rare library vintages, complimentary tastings at our Estate Villa, and private harvest invitations.
          </p>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WINE_CLUB_TIERS.map((tier) => {
            const isFeatured = tier.id === 'vigneron-tier';
            return (
              <div
                key={tier.id}
                className={`bg-[#2A0002]/90 border transition-all duration-300 p-8 flex flex-col justify-between relative ${
                  isFeatured
                    ? 'border-[#B89B5E] shadow-2xl scale-105 z-20'
                    : 'border-[#B89B5E]/40 hover:border-[#B89B5E]'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#B89B5E] text-white px-4 py-1 text-[10px] uppercase font-['Manrope'] tracking-widest font-bold flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-white" /> Most Popular
                  </div>
                )}

                <div>
                  <div className="text-center pb-6 border-b border-[#B89B5E]/30 mb-6">
                    <h3 className="font-['EB_Garamond'] text-3xl font-normal text-[#F9F7F2] mb-1">
                      {tier.name}
                    </h3>
                    <p className="font-['Manrope'] text-xs text-[#B89B5E] tracking-widest uppercase mb-3 font-semibold">
                      {tier.bottlesPerShipment} Bottles • {tier.frequency}
                    </p>
                    <div className="text-2xl font-bold font-['Manrope'] text-[#F9F7F2]">
                      {tier.discount}
                    </div>
                    <span className="text-xs text-[#F9F7F2]/60 font-['Manrope'] block mt-1">
                      Est. {tier.priceEstimate}
                    </span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {tier.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs font-['Manrope'] text-[#F9F7F2]/90 font-light">
                        <Check className="w-4 h-4 text-[#B89B5E] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onJoinTier(tier.name)}
                  id={`join-tier-${tier.id}`}
                  className={`w-full py-3.5 text-xs font-['Manrope'] uppercase tracking-widest font-bold transition-all ${
                    isFeatured
                      ? 'bg-[#B89B5E] text-white hover:bg-[#F9F7F2] hover:text-[#4A0E0E]'
                      : 'bg-[#F9F7F2] text-[#4A0E0E] hover:bg-[#B89B5E] hover:text-white'
                  }`}
                >
                  Join {tier.name}
                </button>
              </div>
            );
          })}
        </div>

        {/* Member Guarantees */}
        <div className="mt-16 pt-12 border-t border-[#B89B5E]/30 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-8 h-8 text-[#B89B5E] mb-3" />
            <h4 className="font-['EB_Garamond'] text-xl mb-1 text-[#F9F7F2]">Customized Shipments</h4>
            <p className="font-['Manrope'] text-xs text-[#F9F7F2]/70 font-light">
              Swap bottles before every release to build your ideal personal cellar.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <HeartHandshake className="w-8 h-8 text-[#B89B5E] mb-3" />
            <h4 className="font-['EB_Garamond'] text-xl mb-1 text-[#F9F7F2]">No Commitment</h4>
            <p className="font-['Manrope'] text-xs text-[#F9F7F2]/70 font-light">
              Skip releases or cancel anytime after two fulfilled shipments.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <Sparkles className="w-8 h-8 text-[#B89B5E] mb-3" />
            <h4 className="font-['EB_Garamond'] text-xl mb-1 text-[#F9F7F2]">Estate VIP Concierge</h4>
            <p className="font-['Manrope'] text-xs text-[#F9F7F2]/70 font-light">
              Direct access to our cellarmaster for cellar advice and private tours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
