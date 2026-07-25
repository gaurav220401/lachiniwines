'use client';

import React, { useState, useEffect } from 'react';
import { Wine, WINES } from '@/lib/wines';
import { X, Sparkles, Send, Wine as WineIcon, Utensils, Clock, Gift, Loader2 } from 'lucide-react';

interface SommelierModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialWine?: Wine | null;
}

export default function SommelierModal({
  isOpen,
  onClose,
  initialWine = null,
}: SommelierModalProps) {
  const [selectedWine, setSelectedWine] = useState<Wine | null>(initialWine);
  const [prompt, setPrompt] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialWine) {
      setSelectedWine(initialWine);
    } else {
      setSelectedWine(WINES[0]);
    }
  }, [initialWine]);

  if (!isOpen) return null;

  const handleAskSommelier = async (customPrompt?: string, actionType?: string) => {
    const queryPrompt = customPrompt || prompt;
    if (!queryPrompt.trim()) return;

    setLoading(true);
    setError(null);
    setResponse('');

    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: queryPrompt,
          action: actionType || 'general',
          wineName: selectedWine ? `${selectedWine.vintage} ${selectedWine.name}` : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get Sommelier advice');
      }

      setResponse(data.text);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while consulting Cellar Master AI');
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    {
      label: 'Food Pairing Recommendation',
      icon: Utensils,
      text: `What dishes best complement the ${selectedWine?.vintage || ''} ${selectedWine?.name || 'Lachini Pinot Noir'} for an intimate dinner?`,
      action: 'pairing'
    },
    {
      label: 'Cellar & Decanting Guide',
      icon: Clock,
      text: `How many years can I cellar the ${selectedWine?.vintage || ''} ${selectedWine?.name || 'Lachini wine'} and what decanting time do you recommend?`,
      action: 'cellar'
    },
    {
      label: 'Sommelier Gift Advisor',
      icon: Gift,
      text: `I am looking for an extraordinary wine gift for a serious Pinot Noir collector. Which Lachini vintage should I select?`,
      action: 'gift'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#F9F7F2] w-full max-w-2xl border border-[#B89B5E] shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#4A0E0E] text-[#F9F7F2] p-6 flex items-center justify-between border-b border-[#B89B5E]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#B89B5E] text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-['EB_Garamond'] text-2xl font-normal text-[#F9F7F2]">
                Lachini Cellar Master AI
              </h3>
              <p className="font-['Manrope'] text-[10px] uppercase tracking-widest text-[#B89B5E] font-semibold">
                Powered by Gemini 2.5 Flash • Sommelier & Viticulture Advisor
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

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 font-['Manrope']">
          {/* Wine Selection Context */}
          <div>
            <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#4A0E0E] mb-2">
              Select Focus Wine (Optional)
            </label>
            <select
              value={selectedWine?.id || ''}
              onChange={(e) => {
                const found = WINES.find((w) => w.id === e.target.value);
                setSelectedWine(found || null);
              }}
              className="w-full bg-[#EBE8E0] border border-[#B89B5E]/50 text-[#4A0E0E] p-3 text-xs font-['Manrope'] focus:outline-none focus:border-[#4A0E0E]"
            >
              {WINES.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.vintage} {w.name} — ${w.price.toFixed(2)} ({w.region})
                </option>
              ))}
            </select>
          </div>

          {/* Quick Prompts */}
          <div>
            <span className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#4A0E0E] mb-3">
              Suggested Consultation Questions
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {samplePrompts.map((sp, idx) => {
                const IconComp = sp.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setPrompt(sp.text);
                      handleAskSommelier(sp.text, sp.action);
                    }}
                    className="p-3 bg-[#EBE8E0]/60 border border-[#EBE8E0] hover:border-[#B89B5E] text-left transition-all hover:bg-[#F9F7F2] flex flex-col justify-between group"
                  >
                    <div className="flex items-center gap-2 text-[#4A0E0E] font-bold text-[11px] mb-1">
                      <IconComp className="w-3.5 h-3.5 text-[#B89B5E]" />
                      <span>{sp.label}</span>
                    </div>
                    <p className="text-[10px] text-[#3E3E3E] line-clamp-2 font-light">
                      {sp.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt Input */}
          <div className="space-y-2">
            <label className="block text-xs font-['Manrope'] uppercase tracking-widest font-bold text-[#4A0E0E]">
              Ask Anything About Lachini Wines or Food Pairings
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. What cheese goes best with 2021 Prima Pinot Noir?"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAskSommelier();
                }}
                className="flex-1 bg-white border border-[#EBE8E0] focus:border-[#B89B5E] p-3 text-xs font-['Manrope'] text-[#4A0E0E] focus:outline-none placeholder:text-[#3E3E3E]/40"
              />
              <button
                onClick={() => handleAskSommelier()}
                disabled={loading || !prompt.trim()}
                id="sommelier-submit-btn"
                className="px-5 bg-[#4A0E0E] text-[#F9F7F2] hover:bg-[#B89B5E] transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Response Display Box */}
          {error && (
            <div className="bg-rose-50 border border-rose-200 p-4 text-xs text-rose-800 font-['Manrope']">
              {error}
            </div>
          )}

          {loading && (
            <div className="p-8 bg-[#EBE8E0]/40 border border-[#EBE8E0] text-center space-y-3 animate-pulse">
              <Loader2 className="w-6 h-6 text-[#B89B5E] animate-spin mx-auto" />
              <p className="font-['EB_Garamond'] text-lg text-[#4A0E0E] italic">
                Consulting the Lachini Cellar Master archives...
              </p>
            </div>
          )}

          {response && !loading && (
            <div className="bg-white border border-[#B89B5E] p-6 shadow-xs space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-xs font-['Manrope'] text-[#B89B5E] font-bold uppercase tracking-widest pb-2 border-b border-[#EBE8E0]">
                <Sparkles className="w-3.5 h-3.5 text-[#B89B5E]" />
                Sommelier Advice
              </div>
              <div className="prose prose-sm font-['Manrope'] text-xs sm:text-sm text-[#3E3E3E] leading-relaxed whitespace-pre-wrap font-light">
                {response}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
