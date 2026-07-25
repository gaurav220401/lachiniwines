'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Wine, WINES } from '@/lib/wines';
import { SlidersHorizontal, Search, Eye, ShoppingBag, Check, Sparkles } from 'lucide-react';

interface ShopSectionProps {
  onSelectWine: (wine: Wine) => void;
  onAddToCart: (wine: Wine) => void;
  addedWineId: string | null;
  onOpenSommelierWithWine: (wine: Wine) => void;
}

export default function ShopSection({
  onSelectWine,
  onAddToCart,
  addedWineId,
  onOpenSommelierWithWine,
}: ShopSectionProps) {
  const [selectedVarietal, setSelectedVarietal] = useState<string>('All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedVintage, setSelectedVintage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(150);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  const filteredWines = useMemo(() => {
    return WINES.filter((wine) => {
      if (selectedVarietal !== 'All' && wine.varietal !== selectedVarietal) return false;
      if (selectedRegion !== 'All' && wine.region !== selectedRegion) return false;
      if (selectedVintage !== 'All' && wine.vintage !== selectedVintage) return false;
      if (wine.price > maxPrice) return false;
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = wine.name.toLowerCase().includes(query);
        const matchesVarietal = wine.varietal.toLowerCase().includes(query);
        const matchesDesc = wine.description.toLowerCase().includes(query);
        if (!matchesName && !matchesVarietal && !matchesDesc) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'vintage-desc') return parseInt(b.vintage) - parseInt(a.vintage);
      return 0; // featured
    });
  }, [selectedVarietal, selectedRegion, selectedVintage, maxPrice, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedVarietal('All');
    setSelectedRegion('All');
    setSelectedVintage('All');
    setMaxPrice(150);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section id="shop" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-[#EBE8E0]">
      {/* Header Title */}
      <div className="flex flex-col items-center text-center mb-12">
        <span className="font-['Manrope'] text-xs uppercase tracking-[0.3em] text-[#B89B5E] mb-2 font-semibold">
          Estate Collection
        </span>
        <h2 className="font-['EB_Garamond'] text-3xl sm:text-5xl text-[#4A0E0E] italic font-normal mb-4">
          Artisanal Wines & Vintage Allocations
        </h2>
        <div className="w-16 h-px bg-[#B89B5E] my-2" />
        <p className="font-['Manrope'] text-sm text-[#3E3E3E] max-w-xl font-light">
          Handcrafted in small, limited quantities with zero compromise. Filter by varietal, vintage, or terroir to discover your ideal bottle.
        </p>
      </div>

      {/* Top Search and Sort Bar */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-8 pb-6 border-b border-[#EBE8E0]">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B89B5E]" />
          <input
            type="text"
            placeholder="Search wines by name or flavor profile..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F9F7F2] border border-[#EBE8E0] focus:border-[#B89B5E] pl-10 pr-4 py-2.5 text-xs font-['Manrope'] focus:outline-none text-[#4A0E0E] placeholder:text-[#3E3E3E]/50"
          />
        </div>

        {/* Mobile Filter Toggle & Sort selector */}
        <div className="flex items-center justify-between md:justify-end gap-4">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            id="mobile-filter-btn"
            className="md:hidden flex items-center gap-2 px-4 py-2.5 bg-[#EBE8E0] text-[#4A0E0E] font-['Manrope'] text-xs uppercase tracking-wider font-semibold"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#B89B5E]" />
            Filters
          </button>

          <div className="flex items-center gap-2">
            <span className="font-['Manrope'] text-xs uppercase tracking-wider text-[#3E3E3E] hidden sm:inline">
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#F9F7F2] border border-[#EBE8E0] px-3 py-2.5 text-xs font-['Manrope'] text-[#4A0E0E] focus:outline-none focus:border-[#B89B5E]"
            >
              <option value="featured">Featured Allocations</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="vintage-desc">Vintage: Newest First</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar Filters */}
        <aside
          className={`w-full md:w-64 shrink-0 space-y-8 ${
            mobileFilterOpen ? 'block' : 'hidden md:block'
          }`}
        >
          {/* Filter Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#EBE8E0]">
            <h3 className="font-['EB_Garamond'] text-lg font-semibold text-[#4A0E0E] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#B89B5E]" />
              Filter By
            </h3>
            <button
              onClick={resetFilters}
              id="reset-filters-btn"
              className="font-['Manrope'] text-[11px] uppercase tracking-wider text-[#B89B5E] hover:underline"
            >
              Reset
            </button>
          </div>

          {/* Varietal Filter */}
          <div>
            <h4 className="font-['Manrope'] text-xs uppercase tracking-widest text-[#4A0E0E] font-bold mb-3">
              Varietal
            </h4>
            <div className="space-y-1.5">
              {['All', 'Pinot Noir', 'Rosé', 'Cabernet Sauvignon'].map((v) => (
                <button
                  key={v}
                  onClick={() => setSelectedVarietal(v)}
                  className={`w-full text-left font-['Manrope'] text-xs py-1.5 px-3 flex justify-between items-center transition-colors ${
                    selectedVarietal === v
                      ? 'bg-[#4A0E0E] text-[#F9F7F2] font-semibold'
                      : 'text-[#3E3E3E] hover:bg-[#EBE8E0]/50'
                  }`}
                >
                  <span>{v}</span>
                  <span className="text-[10px] opacity-70">
                    ({v === 'All' ? WINES.length : WINES.filter((w) => w.varietal === v).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Region Filter */}
          <div>
            <h4 className="font-['Manrope'] text-xs uppercase tracking-widest text-[#4A0E0E] font-bold mb-3">
              Region / Terroir
            </h4>
            <div className="space-y-1.5">
              {['All', 'Chehalem Mountains', 'Red Mountain', 'Willamette Valley'].map((r) => (
                <button
                  key={r}
                  onClick={() => setSelectedRegion(r)}
                  className={`w-full text-left font-['Manrope'] text-xs py-1.5 px-3 flex justify-between items-center transition-colors ${
                    selectedRegion === r
                      ? 'bg-[#4A0E0E] text-[#F9F7F2] font-semibold'
                      : 'text-[#3E3E3E] hover:bg-[#EBE8E0]/50'
                  }`}
                >
                  <span>{r}</span>
                  <span className="text-[10px] opacity-70">
                    ({r === 'All' ? WINES.length : WINES.filter((w) => w.region === r).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Vintage Filter */}
          <div>
            <h4 className="font-['Manrope'] text-xs uppercase tracking-widest text-[#4A0E0E] font-bold mb-3">
              Vintage
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {['All', '2021', '2022', '2023', '2024'].map((v) => (
                <button
                  key={v}
                  onClick={() => setSelectedVintage(v)}
                  className={`px-3 py-1 font-['Manrope'] text-xs transition-colors ${
                    selectedVintage === v
                      ? 'bg-[#B89B5E] text-white font-semibold'
                      : 'bg-[#EBE8E0] text-[#3E3E3E] hover:bg-[#4A0E0E] hover:text-white'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-['Manrope'] text-xs uppercase tracking-widest text-[#4A0E0E] font-bold">
                Max Price
              </h4>
              <span className="font-['Manrope'] text-xs font-semibold text-[#B89B5E]">
                ${maxPrice}
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="150"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#4A0E0E] bg-[#EBE8E0] h-1.5 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#3E3E3E] mt-1">
              <span>$30</span>
              <span>$150</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredWines.length === 0 ? (
            <div className="bg-[#EBE8E0]/40 border border-[#EBE8E0] p-12 text-center my-8">
              <p className="font-['EB_Garamond'] text-2xl text-[#4A0E0E] mb-2 italic">
                No wines match your chosen filters.
              </p>
              <p className="font-['Manrope'] text-xs text-[#3E3E3E] mb-6">
                Try widening your search or reset filters to explore our full estate cellar.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 bg-[#4A0E0E] text-[#F9F7F2] font-['Manrope'] text-xs uppercase tracking-wider font-semibold hover:bg-[#B89B5E] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWines.map((wine) => {
                const isRecentlyAdded = addedWineId === wine.id;
                return (
                  <div
                    key={wine.id}
                    className="group bg-[#F9F7F2] border border-[#EBE8E0] hover:border-[#B89B5E] transition-all duration-300 flex flex-col justify-between overflow-hidden relative shadow-xs hover:shadow-md"
                  >
                    {/* Badge */}
                    {wine.limited && (
                      <span className="absolute top-3 left-3 z-10 bg-[#4A0E0E] text-[#F9F7F2] font-['Manrope'] text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold">
                        Limited Allocation
                      </span>
                    )}

                    {/* Wine Image Showcase */}
                    <div className="relative h-72 w-full pt-6 px-4 bg-gradient-to-b from-[#F9F7F2] to-[#EBE8E0]/60 flex items-center justify-center overflow-hidden">
                      <Image
                        src={wine.image}
                        alt={wine.name}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />

                      {/* Quick View overlay buttons */}
                      <div className="absolute inset-0 bg-[#4A0E0E]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
                        <button
                          onClick={() => onSelectWine(wine)}
                          id={`quick-view-${wine.id}`}
                          className="bg-[#F9F7F2] text-[#4A0E0E] px-4 py-2 text-xs font-['Manrope'] font-semibold uppercase tracking-wider hover:bg-[#B89B5E] hover:text-white transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                          <Eye className="w-3.5 h-3.5" /> Quick View
                        </button>
                        <button
                          onClick={() => onOpenSommelierWithWine(wine)}
                          className="bg-[#4A0E0E] text-[#F9F7F2] p-2 text-xs hover:bg-[#B89B5E] transition-colors shadow-sm"
                          title="Ask Sommelier AI about this bottle"
                        >
                          <Sparkles className="w-4 h-4 text-[#B89B5E]" />
                        </button>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[#B89B5E] font-['Manrope'] tracking-wider uppercase mb-1 font-semibold">
                          <span>{wine.vintage} Vintage</span>
                          <span>{wine.region}</span>
                        </div>

                        <h3 className="font-['EB_Garamond'] text-2xl text-[#4A0E0E] font-normal mb-1 group-hover:text-[#B89B5E] transition-colors">
                          {wine.name}
                        </h3>

                        <p className="font-['Manrope'] text-xs text-[#3E3E3E] line-clamp-2 mb-3 leading-relaxed font-light">
                          {wine.description}
                        </p>

                        {/* Tasting Notes Tags */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {wine.tastingNotes.slice(0, 3).map((note, idx) => (
                            <span
                              key={idx}
                              className="bg-[#EBE8E0] text-[#4A0E0E] text-[10px] font-['Manrope'] px-2 py-0.5 rounded-none"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer Price & Add to Cart button */}
                      <div className="pt-3 border-t border-[#EBE8E0] flex items-center justify-between mt-2">
                        <div>
                          <span className="font-['Manrope'] text-lg font-bold text-[#4A0E0E]">
                            ${wine.price.toFixed(2)}
                          </span>
                          <span className="text-[10px] text-[#3E3E3E] block">/ 750ml bottle</span>
                        </div>

                        <button
                          onClick={() => onAddToCart(wine)}
                          id={`add-to-cart-${wine.id}`}
                          className={`px-4 py-2.5 text-xs font-['Manrope'] font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                            isRecentlyAdded
                              ? 'bg-emerald-800 text-white'
                              : 'bg-[#4A0E0E] text-[#F9F7F2] hover:bg-[#B89B5E]'
                          }`}
                        >
                          {isRecentlyAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added!
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" /> Add To Cart
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
