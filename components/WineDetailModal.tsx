'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Wine } from '@/lib/wines';
import { X, ShoppingBag, Sparkles, Award, Utensils, Clock, Check } from 'lucide-react';

interface WineDetailModalProps {
  wine: Wine | null;
  onClose: () => void;
  onAddToCart: (wine: Wine, quantity: number) => void;
  onOpenSommelierWithWine: (wine: Wine) => void;
}

export default function WineDetailModal({
  wine,
  onClose,
  onAddToCart,
  onOpenSommelierWithWine,
}: WineDetailModalProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);

  if (!wine) return null;

  const handleAdd = () => {
    onAddToCart(wine, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#F9F7F2] w-full max-w-4xl border border-[#B89B5E] shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-[#4A0E0E] text-[#F9F7F2] p-2 hover:bg-[#B89B5E] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Bottle Display */}
        <div className="md:w-1/2 bg-gradient-to-b from-[#F9F7F2] via-[#EBE8E0] to-[#E2DDD0] p-8 flex items-center justify-center relative min-h-[300px]">
          {wine.limited && (
            <span className="absolute top-4 left-4 bg-[#4A0E0E] text-[#F9F7F2] text-[10px] uppercase font-['Manrope'] tracking-widest px-3 py-1 font-bold">
              Limited Allocation
            </span>
          )}
          <div className="relative h-80 w-full max-w-xs">
            <Image
              src={wine.image}
              alt={wine.name}
              fill
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Right Wine Details */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-['Manrope'] text-[#B89B5E] uppercase tracking-widest font-semibold mb-1">
              <span>{wine.vintage} Vintage</span>
              <span>•</span>
              <span>{wine.appellation}</span>
            </div>

            <h2 className="font-['EB_Garamond'] text-3xl sm:text-4xl text-[#4A0E0E] font-normal mb-2">
              {wine.name}
            </h2>

            <div className="flex items-center gap-3">
              <span className="font-['Manrope'] text-2xl font-bold text-[#4A0E0E]">
                ${wine.price.toFixed(2)}
              </span>
              <span className="text-xs text-[#3E3E3E] font-['Manrope']">
                Alc {wine.alcohol}
              </span>
            </div>
          </div>

          {wine.accolades && (
            <div className="bg-[#4A0E0E] text-[#F9F7F2] px-3.5 py-2 inline-flex items-center gap-2 text-xs font-['Manrope'] font-medium">
              <Award className="w-4 h-4 text-[#B89B5E]" />
              {wine.accolades}
            </div>
          )}

          <p className="font-['Manrope'] text-xs sm:text-sm text-[#3E3E3E] leading-relaxed font-light">
            {wine.description}
          </p>

          {/* Tasting Profile */}
          <div>
            <h4 className="font-['Manrope'] text-xs uppercase tracking-widest text-[#4A0E0E] font-bold mb-2">
              Tasting Profile
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {wine.tastingNotes.map((note, idx) => (
                <span
                  key={idx}
                  className="bg-[#EBE8E0] text-[#4A0E0E] text-xs font-['Manrope'] px-3 py-1 font-medium border border-[#B89B5E]/30"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Food Pairings */}
          <div>
            <h4 className="font-['Manrope'] text-xs uppercase tracking-widest text-[#4A0E0E] font-bold mb-2 flex items-center gap-1.5">
              <Utensils className="w-3.5 h-3.5 text-[#B89B5E]" />
              Chef Pairings
            </h4>
            <ul className="text-xs text-[#3E3E3E] space-y-1 font-['Manrope'] font-light">
              {wine.foodPairings.map((pairing, idx) => (
                <li key={idx}>• {pairing}</li>
              ))}
            </ul>
          </div>

          {/* Cellaring Notes */}
          <div>
            <h4 className="font-['Manrope'] text-xs uppercase tracking-widest text-[#4A0E0E] font-bold mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#B89B5E]" />
              Cellaring & Serving
            </h4>
            <p className="text-xs text-[#3E3E3E] font-['Manrope'] font-light">
              {wine.cellaringNotes}
            </p>
          </div>

          {/* Quantity and Actions */}
          <div className="pt-4 border-t border-[#EBE8E0] space-y-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#B89B5E]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-sm font-bold text-[#4A0E0E] hover:bg-[#EBE8E0]"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-xs font-bold font-['Manrope'] text-[#4A0E0E]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-sm font-bold text-[#4A0E0E] hover:bg-[#EBE8E0]"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                id="modal-add-to-cart-btn"
                className={`flex-1 py-3 text-xs font-['Manrope'] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 ${
                  added
                    ? 'bg-emerald-800 text-white'
                    : 'bg-[#4A0E0E] text-[#F9F7F2] hover:bg-[#B89B5E]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added To Order
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add To Order — ${(wine.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenSommelierWithWine(wine);
              }}
              className="w-full py-2.5 border border-[#B89B5E] text-[#4A0E0E] hover:bg-[#B89B5E] hover:text-white text-xs font-['Manrope'] uppercase tracking-widest font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B89B5E] hover:text-white" />
              Ask Sommelier AI About Cellaring & Custom Pairings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
