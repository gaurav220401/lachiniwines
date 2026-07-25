'use client';

import React, { useState } from 'react';
import { X, Calendar, Users, Mail, Phone, Check } from 'lucide-react';

interface PrivateEventsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivateEventsModal({ isOpen, onClose }: PrivateEventsModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding & Reception',
    guestCount: '50-100',
    preferredDate: '',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#F9F7F2] w-full max-w-xl border border-[#B89B5E] shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col font-['Manrope']"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#4A0E0E] text-[#F9F7F2] p-6 flex items-center justify-between border-b border-[#B89B5E]">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#B89B5E] tracking-widest block mb-1">
              Weddings, Rehearsals & Corporate Retreats
            </span>
            <h3 className="font-['EB_Garamond'] text-2xl font-normal text-[#F9F7F2]">
              Private Event Inquiry
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#F9F7F2] hover:text-[#B89B5E] p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-xs">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
              <div className="w-12 h-12 bg-[#B89B5E] text-white rounded-full flex items-center justify-center mx-auto mb-2">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-['EB_Garamond'] text-2xl text-[#4A0E0E]">
                Inquiry Dispatched to Event Director
              </h4>
              <p className="text-xs text-[#3E3E3E] font-light max-w-sm mx-auto leading-relaxed">
                Thank you, <strong className="text-[#4A0E0E]">{formData.name}</strong>. Our Private Events Manager will contact you within 24 hours with package brochures and available estate dates.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 bg-[#4A0E0E] text-[#F9F7F2] text-xs font-bold uppercase tracking-widest hover:bg-[#B89B5E] transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E0E] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="First & Last Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-2.5 text-xs text-[#4A0E0E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E0E] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-2.5 text-xs text-[#4A0E0E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E0E] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(503) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-2.5 text-xs text-[#4A0E0E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E0E] mb-1">
                    Event Category
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-2.5 text-xs text-[#4A0E0E] focus:outline-none"
                  >
                    <option value="Wedding & Reception">Wedding & Reception</option>
                    <option value="Rehearsal Dinner">Rehearsal Dinner</option>
                    <option value="Corporate Executive Retreat">Corporate Executive Retreat</option>
                    <option value="Private Birthday / Anniversary">Private Birthday / Anniversary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E0E] mb-1">
                    Target Guest Count
                  </label>
                  <select
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                    className="w-full bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-2.5 text-xs text-[#4A0E0E] focus:outline-none"
                  >
                    <option value="Intimate (Under 25)">Intimate (Under 25)</option>
                    <option value="25-50 Guests">25-50 Guests</option>
                    <option value="50-100 Guests">50-100 Guests</option>
                    <option value="100-200 Guests">100-200 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E0E] mb-1">
                  Preferred Date or Season
                </label>
                <input
                  type="text"
                  placeholder="e.g. Early Autumn 2025 or Sept 12, 2025"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-2.5 text-xs text-[#4A0E0E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E0E] mb-1">
                  Vision & Special Requests
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about catering desires, courtyard setup, or wine selection..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-2.5 text-xs text-[#4A0E0E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#4A0E0E] text-[#F9F7F2] text-xs uppercase tracking-widest font-bold hover:bg-[#B89B5E] transition-colors shadow-md"
              >
                Send Event Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
