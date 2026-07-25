'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ShopSection from '@/components/ShopSection';
import WineClubSection from '@/components/WineClubSection';
import VisitTastingSection from '@/components/VisitTastingSection';
import WineDetailModal from '@/components/WineDetailModal';
import SommelierModal from '@/components/SommelierModal';
import EditorialModal from '@/components/EditorialModal';
import UserAccountModal from '@/components/UserAccountModal';
import CartDrawer, { CartItem } from '@/components/CartDrawer';
import PrivateEventsModal from '@/components/PrivateEventsModal';
import Footer from '@/components/Footer';
import { Wine, WINES } from '@/lib/wines';

export default function Home() {
  const [activeNav, setActiveNav] = useState<string>('shop');
  
  // Shopping Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { wine: WINES[0], quantity: 2 }, // 2021 Prima Pinot Noir initial pre-fill
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [addedWineId, setAddedWineId] = useState<string | null>(null);

  // Modals state
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);
  const [isSommelierOpen, setIsSommelierOpen] = useState<boolean>(false);
  const [sommelierFocusWine, setSommelierFocusWine] = useState<Wine | null>(null);
  const [editorialType, setEditorialType] = useState<'people' | 'place' | 'wines' | 'events' | null>(null);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [isPrivateEventsOpen, setIsPrivateEventsOpen] = useState<boolean>(false);

  // Cart Handlers
  const handleAddToCart = (wine: Wine, quantity: number = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.wine.id === wine.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { wine, quantity }];
      }
    });

    setAddedWineId(wine.id);
    setTimeout(() => setAddedWineId(null), 2000);
  };

  const handleUpdateQuantity = (wineId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.wine.id === wineId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (wineId: string) => {
    setCartItems((prev) => prev.filter((item) => item.wine.id !== wineId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Scroll or Nav Handlers
  const handleNavigate = (sectionId: string) => {
    setActiveNav(sectionId);
    if (['people', 'place', 'wines', 'events'].includes(sectionId)) {
      setEditorialType(sectionId as 'people' | 'place' | 'wines' | 'events');
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#F9F7F2] text-[#4A0E0E] flex flex-col font-['Manrope']">
      {/* Sticky Header */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSommelier={() => {
          setSommelierFocusWine(selectedWine || WINES[0]);
          setIsSommelierOpen(true);
        }}
        onOpenAccount={() => setIsAccountOpen(true)}
        activeNav={activeNav}
        setActiveNav={handleNavigate}
      />

      {/* Hero Banner Section */}
      <HeroSection
        onShopClick={() => handleNavigate('shop')}
        onTastingClick={() => handleNavigate('visit')}
      />

      {/* Wine Shop & Allocation Section */}
      <ShopSection
        onSelectWine={(wine) => setSelectedWine(wine)}
        onAddToCart={handleAddToCart}
        addedWineId={addedWineId}
        onOpenSommelierWithWine={(wine) => {
          setSommelierFocusWine(wine);
          setIsSommelierOpen(true);
        }}
      />

      {/* Wine Club Inner Circle Section */}
      <WineClubSection
        onJoinTier={(tierName) => {
          setIsAccountOpen(true);
        }}
      />

      {/* Hospitality & Tasting Rooms Section */}
      <VisitTastingSection
        onOpenPrivateEvents={() => setIsPrivateEventsOpen(true)}
      />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSommelier={() => {
          setSommelierFocusWine(WINES[0]);
          setIsSommelierOpen(true);
        }}
      />

      {/* Wine Quick View Detail Modal */}
      <WineDetailModal
        wine={selectedWine}
        onClose={() => setSelectedWine(null)}
        onAddToCart={handleAddToCart}
        onOpenSommelierWithWine={(wine) => {
          setSommelierFocusWine(wine);
          setIsSommelierOpen(true);
        }}
      />

      {/* Gemini Sommelier AI Modal */}
      <SommelierModal
        isOpen={isSommelierOpen}
        onClose={() => setIsSommelierOpen(false)}
        initialWine={sommelierFocusWine}
      />

      {/* Editorial Story Modal for People, Place, Wines, Events */}
      <EditorialModal
        type={editorialType}
        onClose={() => setEditorialType(null)}
        onNavigateToShop={() => handleNavigate('shop')}
        onNavigateToVisit={() => handleNavigate('visit')}
      />

      {/* Member Account Modal */}
      <UserAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onOpenWineClub={() => handleNavigate('wine-club')}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Private Events Inquiry Modal */}
      <PrivateEventsModal
        isOpen={isPrivateEventsOpen}
        onClose={() => setIsPrivateEventsOpen(false)}
      />
    </main>
  );
}
