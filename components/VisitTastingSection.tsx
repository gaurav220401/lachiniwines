'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Calendar, Clock, MapPin, Users, Check, Sparkles, Navigation, Phone, Mail } from 'lucide-react';

interface VisitTastingSectionProps {
  onOpenPrivateEvents: () => void;
}

export default function VisitTastingSection({ onOpenPrivateEvents }: VisitTastingSectionProps) {
  const [location, setLocation] = useState<'newberg' | 'tualatin'>('newberg');
  const [experience, setExperience] = useState<string>('estate-flight');
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState<string>('1:00 PM');
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');

  const experiences = [
    {
      id: 'estate-flight',
      title: 'Signature Estate Tasting',
      price: 40,
      duration: '60 Mins',
      description: 'Explore 5 estate Pinot Noirs and Rosé paired with artisanal cheeses in our rustic courtyard.'
    },
    {
      id: 'library-reserve',
      title: 'Prima Library Reserve Flight',
      price: 75,
      duration: '75 Mins',
      description: 'Side-by-side vertical tasting of rare Prima Pinot Noir vintages dating back to 2012.'
    },
    {
      id: 'vineyard-walk',
      title: 'Vineyard Walk & Barrel Tasting',
      price: 95,
      duration: '90 Mins',
      description: 'Guided stroll through Jory volcanic soil blocks followed by private barrel samples with winemaking team.'
    }
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) return;
    setBookingConfirmed(true);
  };

  return (
    <section id="visit" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-[#EBE8E0]">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="font-['Manrope'] text-xs uppercase tracking-[0.4em] text-[#B89B5E] mb-3 block font-semibold">
          Hospitality & Tastings
        </span>
        <h2 className="font-['EB_Garamond'] text-4xl sm:text-5xl text-[#4A0E0E] italic font-normal mb-4">
          Visit Our Estate & Tasting Rooms
        </h2>
        <div className="w-16 h-px bg-[#B89B5E] mx-auto mb-4" />
        <p className="font-['Manrope'] text-sm text-[#3E3E3E] leading-relaxed font-light">
          Nestled among rolling hills in Newberg, Oregon. Immerse your senses in Oregon terroir with seated indoor flights, outdoor patio views, and cellar tours.
        </p>
      </div>

      {/* Locations Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Location 1: Newberg Estate Villa */}
        <div 
          onClick={() => setLocation('newberg')}
          className={`cursor-pointer border transition-all p-8 bg-[#F9F7F2] relative flex flex-col justify-between ${
            location === 'newberg'
              ? 'border-[#4A0E0E] ring-1 ring-[#4A0E0E] shadow-md'
              : 'border-[#EBE8E0] hover:border-[#B89B5E]'
          }`}
        >
          {location === 'newberg' && (
            <span className="absolute top-4 right-4 bg-[#4A0E0E] text-[#F9F7F2] text-[10px] font-['Manrope'] uppercase tracking-widest px-2.5 py-1 font-semibold">
              Selected
            </span>
          )}
          <div>
            <div className="relative h-48 w-full mb-6 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1000&auto=format&fit=crop"
                alt="Lachini Estate Villa Newberg"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <span className="text-[10px] font-['Manrope'] text-[#B89B5E] uppercase tracking-widest font-bold block mb-1">
              Primary Winery & Vineyard
            </span>
            <h3 className="font-['EB_Garamond'] text-2xl text-[#4A0E0E] font-normal mb-2">
              Estate Villa & Tasting Room
            </h3>
            <p className="text-xs text-[#3E3E3E] font-['Manrope'] font-light mb-4 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#B89B5E] shrink-0" />
              18225 NE Calkins Lane, Newberg, OR 97132 (Chehalem Mountains)
            </p>
            <p className="text-xs text-[#3E3E3E] font-['Manrope'] leading-relaxed font-light mb-4">
              Our flagship estate featuring panoramic vineyard views, fountain courtyard, private barrel caves, and outdoor seating.
            </p>
          </div>

          <div className="pt-4 border-t border-[#EBE8E0] text-[11px] font-['Manrope'] text-[#4A0E0E] flex justify-between">
            <span>Hours: Thu - Mon (11 AM - 5 PM)</span>
            <span className="font-bold text-[#B89B5E]">Reservations Advised</span>
          </div>
        </div>

        {/* Location 2: Tualatin Tasting Room */}
        <div 
          onClick={() => setLocation('tualatin')}
          className={`cursor-pointer border transition-all p-8 bg-[#F9F7F2] relative flex flex-col justify-between ${
            location === 'tualatin'
              ? 'border-[#4A0E0E] ring-1 ring-[#4A0E0E] shadow-md'
              : 'border-[#EBE8E0] hover:border-[#B89B5E]'
          }`}
        >
          {location === 'tualatin' && (
            <span className="absolute top-4 right-4 bg-[#4A0E0E] text-[#F9F7F2] text-[10px] font-['Manrope'] uppercase tracking-widest px-2.5 py-1 font-semibold">
              Selected
            </span>
          )}
          <div>
            <div className="relative h-48 w-full mb-6 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1000&auto=format&fit=crop"
                alt="Tualatin Tasting Room"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <span className="text-[10px] font-['Manrope'] text-[#B89B5E] uppercase tracking-widest font-bold block mb-1">
              Urban Tasting Lounge
            </span>
            <h3 className="font-['EB_Garamond'] text-2xl text-[#4A0E0E] font-normal mb-2">
              Tualatin Winery Lounge
            </h3>
            <p className="text-xs text-[#3E3E3E] font-['Manrope'] font-light mb-4 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#B89B5E] shrink-0" />
              21455 SW Oregon St, Sherwood / Tualatin, OR 97140
            </p>
            <p className="text-xs text-[#3E3E3E] font-['Manrope'] leading-relaxed font-light mb-4">
              Convenient urban tasting location closer to Portland featuring cozy fire pits, live acoustic music sessions, and wine club pickup hub.
            </p>
          </div>

          <div className="pt-4 border-t border-[#EBE8E0] text-[11px] font-['Manrope'] text-[#4A0E0E] flex justify-between">
            <span>Hours: Wed - Sun (12 PM - 7 PM)</span>
            <span className="font-bold text-[#B89B5E]">Walk-ins Welcome</span>
          </div>
        </div>
      </div>

      {/* Interactive Reservation Experience Widget */}
      <div className="bg-[#2A0002] text-[#F9F7F2] p-8 sm:p-12 border border-[#B89B5E] shadow-xl">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="font-['Manrope'] text-xs uppercase tracking-[0.3em] text-[#B89B5E] font-bold block mb-1">
              Reserve Your Flight
            </span>
            <h3 className="font-['EB_Garamond'] text-3xl sm:text-4xl italic font-normal text-[#F9F7F2]">
              Book a Tasting Experience
            </h3>
          </div>

          {bookingConfirmed ? (
            <div className="bg-[#4A0E0E] p-8 border border-[#B89B5E] text-center animate-in fade-in duration-300">
              <div className="w-12 h-12 bg-[#B89B5E] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-['EB_Garamond'] text-3xl font-normal text-[#F9F7F2] mb-2">
                Tasting Reservation Confirmed!
              </h4>
              <p className="font-['Manrope'] text-xs text-[#F9F7F2]/80 mb-6 font-light">
                Thank you, <strong className="text-white">{guestName}</strong>. A confirmation email has been dispatched to <strong className="text-[#B89B5E]">{guestEmail}</strong>.
              </p>

              <div className="bg-[#2A0002] p-4 text-left max-w-md mx-auto text-xs font-['Manrope'] space-y-2 mb-6 border border-[#B89B5E]/40">
                <p><strong>Location:</strong> {location === 'newberg' ? 'Estate Villa (Newberg)' : 'Tualatin Winery Lounge'}</p>
                <p><strong>Experience:</strong> {experiences.find(e => e.id === experience)?.title}</p>
                <p><strong>Guests:</strong> {guests} Person(s)</p>
                <p><strong>Date & Time:</strong> {date} at {timeSlot}</p>
              </div>

              <button
                onClick={() => setBookingConfirmed(false)}
                className="px-6 py-2.5 bg-[#B89B5E] text-white font-['Manrope'] text-xs uppercase tracking-wider font-semibold hover:bg-[#F9F7F2] hover:text-[#4A0E0E] transition-colors"
              >
                Book Another Experience
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-8">
              {/* Select Experience Cards */}
              <div>
                <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#B89B5E] mb-3">
                  1. Select Experience Type
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {experiences.map((exp) => (
                    <div
                      key={exp.id}
                      onClick={() => setExperience(exp.id)}
                      className={`cursor-pointer p-4 border transition-all text-left ${
                        experience === exp.id
                          ? 'bg-[#4A0E0E] border-[#B89B5E] ring-1 ring-[#B89B5E]'
                          : 'bg-[#4A0E0E]/40 border-[#B89B5E]/30 hover:border-[#B89B5E]'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-['EB_Garamond'] text-lg text-[#F9F7F2]">
                          {exp.title}
                        </h4>
                        <span className="font-['Manrope'] text-sm font-bold text-[#B89B5E]">
                          ${exp.price}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#B89B5E] uppercase tracking-wider block mb-2 font-semibold">
                        {exp.duration}
                      </span>
                      <p className="text-[11px] text-[#F9F7F2]/70 font-['Manrope'] leading-relaxed font-light">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guests, Date, Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#B89B5E] mb-2 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" /> 2. Guest Count
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-[#4A0E0E] border border-[#B89B5E]/50 text-white p-3 text-xs font-['Manrope'] focus:outline-none focus:border-[#B89B5E]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#B89B5E] mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> 3. Select Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#4A0E0E] border border-[#B89B5E]/50 text-white p-3 text-xs font-['Manrope'] focus:outline-none focus:border-[#B89B5E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#B89B5E] mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> 4. Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-[#4A0E0E] border border-[#B89B5E]/50 text-white p-3 text-xs font-['Manrope'] focus:outline-none focus:border-[#B89B5E]"
                  >
                    {['11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'].map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#B89B5E] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="First & Last Name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-[#4A0E0E] border border-[#B89B5E]/50 text-white p-3 text-xs font-['Manrope'] focus:outline-none focus:border-[#B89B5E] placeholder:text-white/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#B89B5E] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full bg-[#4A0E0E] border border-[#B89B5E]/50 text-white p-3 text-xs font-['Manrope'] focus:outline-none focus:border-[#B89B5E] placeholder:text-white/40"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-[#B89B5E]/30">
                <div className="text-left text-xs text-[#F9F7F2]/80 font-['Manrope']">
                  Total: <strong className="text-lg text-[#B89B5E] ml-1">${(experiences.find(e => e.id === experience)?.price || 40) * guests}</strong>
                  <span className="block text-[10px] text-[#F9F7F2]/50">Tasting fee waived with 2-bottle purchase per guest</span>
                </div>

                <button
                  type="submit"
                  id="confirm-reservation-btn"
                  className="w-full sm:w-auto px-10 py-4 bg-[#B89B5E] text-white font-['Manrope'] text-xs uppercase tracking-widest font-bold hover:bg-[#F9F7F2] hover:text-[#4A0E0E] transition-all shadow-md"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Private Events Banner */}
      <div className="mt-16 bg-[#F9F7F2] border border-[#EBE8E0] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-[10px] font-['Manrope'] text-[#B89B5E] uppercase tracking-widest font-bold block mb-1">
            Weddings & Corporate Dinners
          </span>
          <h3 className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#4A0E0E]">
            Host Your Private Event At Lachini Estate
          </h3>
          <p className="font-['Manrope'] text-xs text-[#3E3E3E] max-w-xl mt-1 font-light">
            Exclusive access to our fountain courtyard, barrel caves, and rustic tasting barn for intimate gatherings, rehearsal dinners, and executive retreats.
          </p>
        </div>

        <button
          onClick={onOpenPrivateEvents}
          id="private-events-inquiry-btn"
          className="shrink-0 px-8 py-3.5 bg-[#4A0E0E] text-[#F9F7F2] font-['Manrope'] text-xs uppercase tracking-widest font-semibold hover:bg-[#B89B5E] transition-colors"
        >
          Inquire For Private Events
        </button>
      </div>
    </section>
  );
}
