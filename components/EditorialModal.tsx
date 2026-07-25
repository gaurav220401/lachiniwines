'use client';

import React from 'react';
import Image from 'next/image';
import { X, MapPin, Wine as WineIcon, Sparkles, Award } from 'lucide-react';

interface EditorialModalProps {
  type: 'people' | 'place' | 'wines' | 'events' | null;
  onClose: () => void;
  onNavigateToShop: () => void;
  onNavigateToVisit: () => void;
}

export default function EditorialModal({
  type,
  onClose,
  onNavigateToShop,
  onNavigateToVisit,
}: EditorialModalProps) {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#F9F7F2] w-full max-w-3xl border border-[#B89B5E] shadow-2xl overflow-hidden relative max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="bg-[#4A0E0E] text-[#F9F7F2] px-6 py-4 flex items-center justify-between border-b border-[#B89B5E]/30">
          <span className="font-['Manrope'] text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-bold">
            {type === 'people' && 'Our People & Legacy'}
            {type === 'place' && 'Our Place & Terroir'}
            {type === 'wines' && 'Winemaking Philosophy'}
            {type === 'events' && 'Estate Events & Gatherings'}
          </span>
          <button
            onClick={onClose}
            className="text-[#F9F7F2] hover:text-[#B89B5E] p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 font-['Manrope']">
          {type === 'people' && (
            <div className="space-y-6">
              <div className="relative h-64 w-full overflow-hidden border border-[#EBE8E0]">
                <Image
                  src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1000&auto=format&fit=crop"
                  alt="Ron Lachini in Vineyard"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="text-center max-w-xl mx-auto">
                <h3 className="font-['EB_Garamond'] text-3xl text-[#4A0E0E] italic mb-2">
                  Ron & Marcie Lachini, Founders
                </h3>
                <p className="text-xs text-[#B89B5E] uppercase tracking-widest font-bold mb-4">
                  Stewards of Oregon Land Since 2001
                </p>
                <div className="w-12 h-px bg-[#B89B5E] mx-auto mb-4" />
              </div>

              <p className="text-xs sm:text-sm text-[#3E3E3E] leading-relaxed font-light">
                Founded in 2001, Lachini Vineyards was born out of Ron and Marcie Lachini&apos;s relentless passion for old-world winemaking techniques adapted to Oregon&apos;s premier cool-climate terroir. Believing that exceptional wine is grown in the vineyard rather than manufactured in the cellar, Ron instituted strict biodynamic farming standards from day one.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EBE8E0]">
                <div className="bg-[#EBE8E0]/40 p-4 border border-[#EBE8E0]">
                  <h4 className="font-['EB_Garamond'] text-lg text-[#4A0E0E] mb-1">
                    Biodynamic Farming
                  </h4>
                  <p className="text-xs text-[#3E3E3E] font-light">
                    Zero synthetic pesticides or herbicides. Native cover crops, compost teas, and celestial harvest schedules nourish ancient Jory volcanic soil naturally.
                  </p>
                </div>
                <div className="bg-[#EBE8E0]/40 p-4 border border-[#EBE8E0]">
                  <h4 className="font-['EB_Garamond'] text-lg text-[#4A0E0E] mb-1">
                    Low-Intervention Cellar
                  </h4>
                  <p className="text-xs text-[#3E3E3E] font-light">
                    Unfiltered, native-yeast fermentations aged in tight-grained French oak barrels allow the raw, authentic voice of Chehalem Mountains to shine.
                  </p>
                </div>
              </div>
            </div>
          )}

          {type === 'place' && (
            <div className="space-y-6">
              <div className="relative h-64 w-full overflow-hidden border border-[#EBE8E0]">
                <Image
                  src="https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=1000&auto=format&fit=crop"
                  alt="Chehalem Mountains Jory Soil"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="text-center max-w-xl mx-auto">
                <h3 className="font-['EB_Garamond'] text-3xl text-[#4A0E0E] italic mb-2">
                  The Chehalem Mountains Terroir
                </h3>
                <p className="text-xs text-[#B89B5E] uppercase tracking-widest font-bold mb-4">
                  45 ACRES OF ANCIENT JORY VOLCANIC SOIL
                </p>
                <div className="w-12 h-px bg-[#B89B5E] mx-auto mb-4" />
              </div>

              <p className="text-xs sm:text-sm text-[#3E3E3E] leading-relaxed font-light">
                Perched on a south-facing slope at 450 to 580 feet elevation in the Chehalem Mountains AVA, our vineyard benefits from warm daytime sunshine and crisp Pacific ocean breezes at night. This diurnal temperature shift retains intense natural acidity while developing complex cherry, violet, and forest floor aromatics.
              </p>

              <div className="space-y-3 bg-[#4A0E0E] text-[#F9F7F2] p-6 border border-[#B89B5E]">
                <h4 className="font-['EB_Garamond'] text-xl italic text-[#B89B5E]">
                  Jory Soil Profile
                </h4>
                <p className="text-xs text-[#F9F7F2]/90 leading-relaxed font-light">
                  Deep, reddish volcanic clay-loam formed over 15 million years ago by basalt lava flows. Rich in iron oxide and minerals, Jory soil imparts high-toned red fruit, vibrant minerality, and silky tannic structure unique to Oregon Pinot Noir.
                </p>
              </div>
            </div>
          )}

          {type === 'wines' && (
            <div className="space-y-6">
              <div className="text-center max-w-xl mx-auto">
                <h3 className="font-['EB_Garamond'] text-3xl text-[#4A0E0E] italic mb-2">
                  Our Winemaking Portfolio
                </h3>
                <p className="text-xs text-[#B89B5E] uppercase tracking-widest font-bold mb-4">
                  Single-Block Reserves to Everyday Elegance
                </p>
                <div className="w-12 h-px bg-[#B89B5E] mx-auto mb-4" />
              </div>

              <div className="space-y-4">
                <div className="p-4 border border-[#EBE8E0] bg-white/60">
                  <h4 className="font-['EB_Garamond'] text-xl text-[#4A0E0E] font-normal">
                    Prima Reserve Pinot Noir
                  </h4>
                  <p className="text-xs text-[#3E3E3E] font-light mt-1">
                    The pinnacle of our cellar. Harvested from our oldest 1998 plantings, fermented in open-top French oak punchdowns, and aged 18 months.
                  </p>
                </div>
                <div className="p-4 border border-[#EBE8E0] bg-white/60">
                  <h4 className="font-['EB_Garamond'] text-xl text-[#4A0E0E] font-normal">
                    Cuvée Giselle Pinot Noir
                  </h4>
                  <p className="text-xs text-[#3E3E3E] font-light mt-1">
                    Elegance redefined. Floral violet notes, ripe marionberry, and velvet mouthfeel highlighting high-elevation blocks.
                  </p>
                </div>
                <div className="p-4 border border-[#EBE8E0] bg-white/60">
                  <h4 className="font-['EB_Garamond'] text-xl text-[#4A0E0E] font-normal">
                    Red Mountain La Bestia Cabernet
                  </h4>
                  <p className="text-xs text-[#3E3E3E] font-light mt-1">
                    Sourced from Washington state&apos;s Red Mountain AVA for lovers of full-bodied, structured, age-worthy Cabernet Sauvignon.
                  </p>
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToShop();
                  }}
                  className="px-8 py-3 bg-[#4A0E0E] text-[#F9F7F2] font-['Manrope'] text-xs uppercase tracking-widest font-bold hover:bg-[#B89B5E] transition-colors"
                >
                  Explore Wine Catalog
                </button>
              </div>
            </div>
          )}

          {type === 'events' && (
            <div className="space-y-6">
              <div className="text-center max-w-xl mx-auto">
                <h3 className="font-['EB_Garamond'] text-3xl text-[#4A0E0E] italic mb-2">
                  2025 Estate Events Calendar
                </h3>
                <p className="text-xs text-[#B89B5E] uppercase tracking-widest font-bold mb-4">
                  Harvest Dinners, Music & Masterclasses
                </p>
                <div className="w-12 h-px bg-[#B89B5E] mx-auto mb-4" />
              </div>

              <div className="space-y-4">
                <div className="p-5 border border-[#B89B5E] bg-[#4A0E0E] text-[#F9F7F2]">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] uppercase tracking-widest bg-[#B89B5E] text-white px-2 py-0.5 font-bold">
                      MAY 17, 2025
                    </span>
                    <span className="text-xs text-[#B89B5E]">Member Exclusive</span>
                  </div>
                  <h4 className="font-['EB_Garamond'] text-2xl mb-1 text-[#F9F7F2]">
                    Spring Release & Cellar Cave Soirée
                  </h4>
                  <p className="text-xs text-[#F9F7F2]/80 font-light">
                    Taste our newly released 2023 vintages straight from barrel alongside live chamber music and wood-fired flatbreads.
                  </p>
                </div>

                <div className="p-5 border border-[#EBE8E0] bg-white/60">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] uppercase tracking-widest bg-[#4A0E0E] text-white px-2 py-0.5 font-bold">
                      JULY 12, 2025
                    </span>
                    <span className="text-xs text-[#3E3E3E]">Open to Public</span>
                  </div>
                  <h4 className="font-['EB_Garamond'] text-2xl mb-1 text-[#4A0E0E]">
                    Summer Twilight Jazz in the Courtyard
                  </h4>
                  <p className="text-xs text-[#3E3E3E] font-light">
                    Sip chilled Rosé of Pinot Noir under string lights while Portland&apos;s premier jazz quartet performs.
                  </p>
                </div>

                <div className="p-5 border border-[#EBE8E0] bg-white/60">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] uppercase tracking-widest bg-[#4A0E0E] text-white px-2 py-0.5 font-bold">
                      SEPT 20, 2025
                    </span>
                    <span className="text-xs text-[#3E3E3E]">Reservation Required</span>
                  </div>
                  <h4 className="font-['EB_Garamond'] text-2xl mb-1 text-[#4A0E0E]">
                    Annual Harvest Celebration & Dinner
                  </h4>
                  <p className="text-xs text-[#3E3E3E] font-light">
                    A 5-course farm-to-table banquet served in the vineyard rows celebrating the start of grape picking.
                  </p>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToVisit();
                  }}
                  className="px-8 py-3 bg-[#B89B5E] text-white font-['Manrope'] text-xs uppercase tracking-widest font-bold hover:bg-[#4A0E0E] transition-colors"
                >
                  Reserve Event Tickets
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
