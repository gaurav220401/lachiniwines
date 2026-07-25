'use client';

import React, { useState } from 'react';
import { X, User, Wine, Calendar, CreditCard, LogOut, ShieldCheck } from 'lucide-react';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWineClub: () => void;
}

export default function UserAccountModal({
  isOpen,
  onClose,
  onOpenWineClub,
}: UserAccountModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'reservations'>('profile');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#F9F7F2] w-full max-w-2xl border border-[#B89B5E] shadow-2xl overflow-hidden relative max-h-[85vh] flex flex-col font-['Manrope']"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#4A0E0E] text-[#F9F7F2] p-6 flex items-center justify-between border-b border-[#B89B5E]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#B89B5E] text-white">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-['EB_Garamond'] text-2xl font-normal text-[#F9F7F2]">
                Estate Member Portal
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-[#B89B5E] font-semibold">
                Lachini Wine Club & Reservations Account
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#F9F7F2] hover:text-[#B89B5E] p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-[#EBE8E0] bg-[#EBE8E0]/40 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 text-center uppercase tracking-wider transition-colors ${
              activeTab === 'profile'
                ? 'bg-[#F9F7F2] text-[#4A0E0E] border-b-2 border-[#4A0E0E]'
                : 'text-[#3E3E3E] hover:text-[#4A0E0E]'
            }`}
          >
            Member Profile
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 text-center uppercase tracking-wider transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#F9F7F2] text-[#4A0E0E] border-b-2 border-[#4A0E0E]'
                : 'text-[#3E3E3E] hover:text-[#4A0E0E]'
            }`}
          >
            Allocation History
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            className={`flex-1 py-3 text-center uppercase tracking-wider transition-colors ${
              activeTab === 'reservations'
                ? 'bg-[#F9F7F2] text-[#4A0E0E] border-b-2 border-[#4A0E0E]'
                : 'text-[#3E3E3E] hover:text-[#4A0E0E]'
            }`}
          >
            Tasting Reservations
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-[#4A0E0E] text-[#F9F7F2] p-6 border border-[#B89B5E] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#B89B5E] tracking-widest block mb-1">
                    Membership Tier
                  </span>
                  <h4 className="font-['EB_Garamond'] text-2xl">Vigneron Reserve Member</h4>
                  <p className="text-xs text-[#F9F7F2]/80 mt-1">
                    Active since 2022 • 15% Member Discount Applied
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onOpenWineClub();
                  }}
                  className="px-4 py-2 bg-[#B89B5E] text-white uppercase text-[10px] font-bold tracking-wider hover:bg-[#F9F7F2] hover:text-[#4A0E0E] transition-colors"
                >
                  Manage Membership
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-[#EBE8E0] bg-white">
                  <span className="text-[#B89B5E] font-bold block mb-1">Primary Contact</span>
                  <p className="text-[#4A0E0E] font-semibold text-sm">Eleanor Vance</p>
                  <p className="text-[#3E3E3E] font-light">eleanor.vance@example.com</p>
                  <p className="text-[#3E3E3E] font-light">(503) 555-0192</p>
                </div>

                <div className="p-4 border border-[#EBE8E0] bg-white">
                  <span className="text-[#B89B5E] font-bold block mb-1">Default Shipping Address</span>
                  <p className="text-[#4A0E0E] font-semibold">1420 NW Lovejoy Street</p>
                  <p className="text-[#3E3E3E] font-light">Portland, OR 97209</p>
                  <p className="text-[#3E3E3E] font-light">Adult Signature Required on Delivery</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="p-4 border border-[#EBE8E0] bg-white flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-[#B89B5E] uppercase font-bold tracking-wider block">
                    Order #LV-88902 • Oct 14, 2024
                  </span>
                  <h5 className="font-['EB_Garamond'] text-lg text-[#4A0E0E]">
                    2021 Prima Reserve & 2023 Cuvée Giselle (6 Bottles)
                  </h5>
                  <span className="text-xs text-emerald-700 font-semibold">
                    Delivered via Temperature-Controlled Express
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-sm text-[#4A0E0E] block">$485.00</span>
                  <button className="text-[10px] uppercase font-bold text-[#B89B5E] hover:underline mt-1">
                    Reorder Case
                  </button>
                </div>
              </div>

              <div className="p-4 border border-[#EBE8E0] bg-white flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-[#B89B5E] uppercase font-bold tracking-wider block">
                    Order #LV-72310 • May 02, 2024
                  </span>
                  <h5 className="font-['EB_Garamond'] text-lg text-[#4A0E0E]">
                    Spring Wine Club Allocation (6 Bottles)
                  </h5>
                  <span className="text-xs text-emerald-700 font-semibold">
                    Delivered
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-sm text-[#4A0E0E] block">$390.00</span>
                  <button className="text-[10px] uppercase font-bold text-[#B89B5E] hover:underline mt-1">
                    Reorder Case
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reservations' && (
            <div className="space-y-4">
              <div className="p-5 bg-[#4A0E0E] text-[#F9F7F2] border border-[#B89B5E] flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#B89B5E] font-bold block mb-1">
                    Upcoming Confirmed Flight
                  </span>
                  <h5 className="font-['EB_Garamond'] text-xl">
                    Prima Library Reserve Flight (4 Guests)
                  </h5>
                  <p className="text-xs text-[#F9F7F2]/80 mt-1">
                    Saturday, June 14, 2025 at 2:00 PM • Estate Villa Newberg
                  </p>
                </div>
                <button className="px-3 py-1.5 border border-[#B89B5E] text-xs font-bold text-[#F9F7F2] hover:bg-[#B89B5E] transition-colors">
                  Modify Date
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
