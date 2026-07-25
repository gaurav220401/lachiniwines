'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Wine } from '@/lib/wines';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Check, Sparkles } from 'lucide-react';

export interface CartItem {
  wine: Wine;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (wineId: string, delta: number) => void;
  onRemoveItem: (wineId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [isClubMember, setIsClubMember] = useState<boolean>(false);
  const [checkoutComplete, setCheckoutComplete] = useState<boolean>(false);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.wine.price * item.quantity,
    0
  );

  const discountRate = isClubMember ? 0.15 : 0;
  const discountAmount = subtotal * discountRate;
  const shippingFee = cartItems.length > 0 ? (shippingMethod === 'standard' ? 15 : 35) : 0;
  const total = subtotal - discountAmount + shippingFee;

  const handleCheckout = () => {
    setCheckoutComplete(true);
  };

  const handleFinishCheckout = () => {
    setCheckoutComplete(false);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F9F7F2] border-l border-[#B89B5E] shadow-2xl flex flex-col justify-between relative z-10">
          {/* Header */}
          <div className="bg-[#4A0E0E] text-[#F9F7F2] p-6 flex items-center justify-between border-b border-[#B89B5E]/40">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#B89B5E]" />
              <h3 className="font-['EB_Garamond'] text-2xl font-normal text-[#F9F7F2]">
                Your Order Allocation
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-[#F9F7F2] hover:text-[#B89B5E] p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 font-['Manrope']">
            {checkoutComplete ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-[#B89B5E] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-['EB_Garamond'] text-3xl font-normal text-[#4A0E0E]">
                  Order Placed Successfully!
                </h4>
                <p className="text-xs text-[#3E3E3E] font-light leading-relaxed max-w-xs mx-auto">
                  Thank you for securing your allocation from Lachini Vineyards. Your order tracking receipt has been dispatched to your email.
                </p>

                <div className="bg-[#EBE8E0]/60 p-4 text-left text-xs space-y-1.5 border border-[#EBE8E0] my-4">
                  <p className="font-bold text-[#4A0E0E]">Order Summary:</p>
                  <p>Items: {cartItems.reduce((acc, i) => acc + i.quantity, 0)} Bottles</p>
                  <p>Total Paid: ${total.toFixed(2)}</p>
                  <p>Shipping: Temperature-Controlled Ground</p>
                </div>

                <button
                  onClick={handleFinishCheckout}
                  className="w-full py-3 bg-[#4A0E0E] text-[#F9F7F2] text-xs font-['Manrope'] uppercase tracking-widest font-bold hover:bg-[#B89B5E] transition-colors"
                >
                  Return to Cellar
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#B89B5E] mx-auto opacity-50" />
                <h4 className="font-['EB_Garamond'] text-2xl text-[#4A0E0E] italic">
                  Your allocation cart is empty.
                </h4>
                <p className="text-xs text-[#3E3E3E] font-light max-w-xs mx-auto">
                  Explore our estate Pinot Noir and vintage collections to add bottles to your order.
                </p>
              </div>
            ) : (
              <>
                {/* Member Discount Toggle */}
                <div className="bg-[#EBE8E0]/70 p-3.5 border border-[#B89B5E]/40 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#B89B5E]" />
                    <span className="font-semibold text-[#4A0E0E]">Lachini Wine Club Member?</span>
                  </div>
                  <button
                    onClick={() => setIsClubMember(!isClubMember)}
                    className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider transition-colors ${
                      isClubMember
                        ? 'bg-[#B89B5E] text-white'
                        : 'bg-[#4A0E0E] text-[#F9F7F2]'
                    }`}
                  >
                    {isClubMember ? '15% Discount Active' : 'Apply Member Perk'}
                  </button>
                </div>

                {/* Items List */}
                <div className="space-y-4 divide-y divide-[#EBE8E0]">
                  {cartItems.map(({ wine, quantity }) => (
                    <div key={wine.id} className="pt-4 first:pt-0 flex gap-4 items-center">
                      <div className="relative h-20 w-14 shrink-0 bg-[#EBE8E0]/50 p-1">
                        <Image
                          src={wine.image}
                          alt={wine.name}
                          fill
                          className="object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1">
                        <span className="text-[10px] text-[#B89B5E] uppercase font-bold tracking-wider block">
                          {wine.vintage} Vintage
                        </span>
                        <h4 className="font-['EB_Garamond'] text-lg font-normal text-[#4A0E0E]">
                          {wine.name}
                        </h4>
                        <span className="text-xs font-bold text-[#4A0E0E] block">
                          ${wine.price.toFixed(2)}
                        </span>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-[#B89B5E]">
                            <button
                              onClick={() => onUpdateQuantity(wine.id, -1)}
                              className="px-2 py-0.5 text-xs text-[#4A0E0E] font-bold hover:bg-[#EBE8E0]"
                            >
                              -
                            </button>
                            <span className="px-3 text-xs font-bold">{quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(wine.id, 1)}
                              className="px-2 py-0.5 text-xs text-[#4A0E0E] font-bold hover:bg-[#EBE8E0]"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(wine.id)}
                            className="text-[#3E3E3E] hover:text-rose-700 p-1 transition-colors"
                            title="Remove bottle"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right font-bold text-sm text-[#4A0E0E]">
                        ${(wine.price * quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping Selector */}
                <div className="pt-4 border-t border-[#EBE8E0] space-y-2">
                  <label className="block text-xs uppercase tracking-widest font-bold text-[#4A0E0E]">
                    Shipping Method
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => setShippingMethod('standard')}
                      className={`p-2.5 text-left border transition-all ${
                        shippingMethod === 'standard'
                          ? 'border-[#4A0E0E] bg-[#4A0E0E] text-white font-semibold'
                          : 'border-[#EBE8E0] text-[#3E3E3E]'
                      }`}
                    >
                      <span className="block font-bold">Standard Ground</span>
                      <span className="text-[10px] opacity-80">$15.00 Flat Rate</span>
                    </button>
                    <button
                      onClick={() => setShippingMethod('express')}
                      className={`p-2.5 text-left border transition-all ${
                        shippingMethod === 'express'
                          ? 'border-[#4A0E0E] bg-[#4A0E0E] text-white font-semibold'
                          : 'border-[#EBE8E0] text-[#3E3E3E]'
                      }`}
                    >
                      <span className="block font-bold">Temp-Controlled 2-Day</span>
                      <span className="text-[10px] opacity-80">$35.00 Express</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && !checkoutComplete && (
            <div className="p-6 bg-[#EBE8E0]/50 border-t border-[#B89B5E]/40 space-y-3 font-['Manrope']">
              <div className="space-y-1.5 text-xs text-[#3E3E3E]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {isClubMember && (
                  <div className="flex justify-between text-emerald-800 font-semibold">
                    <span>Member Savings (15%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${shippingFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#4A0E0E] pt-2 border-t border-[#B89B5E]/30">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                id="checkout-drawer-btn"
                className="w-full py-4 bg-[#4A0E0E] text-[#F9F7F2] text-xs font-['Manrope'] uppercase tracking-widest font-bold hover:bg-[#B89B5E] transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                Proceed to Secure Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#3E3E3E]/70">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B89B5E]" />
                Direct winery fulfillment • Temperature controlled packaging
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
