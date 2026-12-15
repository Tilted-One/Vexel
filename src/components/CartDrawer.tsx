import React, { useEffect, useState } from 'react';
import {
  X,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Tag,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';
import { PROMO_CODES } from '../data/tbilisiDistricts';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateCartQuantity,
    removeFromCart,
    appliedPromoCode,
    setAppliedPromoCode,
    useBonusInCart,
    setUseBonusInCart,
    bonusPoints,
    cartSubtotal,
    cartDiscountGel,
    cartBonusUsedGel,
    cartTotalGel,
    showToast,
  } = useVexel();

  const [promoInput, setPromoInput] = useState(appliedPromoCode);

  useEffect(() => {
    setPromoInput(appliedPromoCode);
  }, [appliedPromoCode]);

  if (!isCartOpen) return null;

  const activePromo = PROMO_CODES[appliedPromoCode.trim().toUpperCase()];

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedPromoCode('');
      return;
    }
    if (PROMO_CODES[code]) {
      setAppliedPromoCode(code);
      showToast(`პრომო კოდი ${code} გააქტიურდა!`);
    } else {
      showToast('არასწორი პრომო კოდი. სცადეთ FIRST15, VEXEL10 ან FRIEND20');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0B132B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-[#3A86FF]" />
            <h2 className="text-lg font-extrabold">თქვენი კალათა</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-xl hover:bg-[#1C2541] text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingCart className="w-8 h-8" />
              </div>
              <div className="text-base font-bold text-[#0B132B]">
                კალათა ცარიელია
              </div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                დაამატეთ სასურველი სერვისი კატალოგიდან ან მიიღეთ რეკომენდაცია AI დიაგნოსტიკიდან
              </p>
            </div>
          ) : (
            cart.map((item) => {
              const effectiveUnit = item.discountPercent
                ? Math.round(item.unitPrice * (1 - item.discountPercent / 100))
                : item.unitPrice;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#1C2541] text-white mb-1">
                        {item.modeTag}
                      </span>
                      <h4 className="text-sm font-bold text-[#0B132B] leading-snug">
                        {item.title}
                      </h4>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      title="წაშლა"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {Object.values(item.selectedOptions).length > 0 && (
                    <div className="text-xs text-slate-600">
                      {Object.values(item.selectedOptions).join(' • ')}
                    </div>
                  )}

                  {item.note && (
                    <div className="text-[11px] font-semibold text-[#3A86FF] bg-blue-50 px-2.5 py-1 rounded-lg">
                      {item.note}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 p-1">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-extrabold w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      {item.discountPercent ? (
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs line-through text-slate-400">
                            {item.unitPrice * item.quantity} ₾
                          </span>
                          <span className="text-base font-extrabold text-[#10B981]">
                            {effectiveUnit * item.quantity} ₾
                          </span>
                        </div>
                      ) : (
                        <span className="text-base font-extrabold text-[#0B132B]">
                          {effectiveUnit * item.quantity} ₾
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer: Promo, Bonus & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 bg-slate-50 border-t border-slate-200 space-y-4">
            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="პრომო კოდი (FIRST15, VEXEL10, FRIEND20)"
                    className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold uppercase outline-none focus:border-[#3A86FF]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#1C2541] text-white text-xs font-bold cursor-pointer"
                >
                  გამოყენება
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(PROMO_CODES).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setPromoInput(code);
                      setAppliedPromoCode(code);
                      showToast(`პრომო კოდი ${code} გააქტიურდა!`);
                    }}
                    className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 hover:border-[#3A86FF] cursor-pointer"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </form>

            {/* Bonus Points Toggle */}
            {bonusPoints > 0 && (
              <label className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 cursor-pointer">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                  <Sparkles className="w-4 h-4 text-[#10B981]" />
                  <span>ბონუს ქულების გამოყენება ({bonusPoints} ₾)</span>
                </div>
                <input
                  type="checkbox"
                  checked={useBonusInCart}
                  onChange={(e) => setUseBonusInCart(e.target.checked)}
                  className="w-4 h-4 accent-[#10B981]"
                />
              </label>
            )}

            {/* Totals */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>ჯამური ღირებულება:</span>
                <span className="font-bold">{cartSubtotal} ₾</span>
              </div>
              {cartDiscountGel > 0 && (
                <div className="flex justify-between text-[#10B981] font-bold">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {activePromo?.labelKa}:
                  </span>
                  <span>-{cartDiscountGel} ₾</span>
                </div>
              )}
              {cartBonusUsedGel > 0 && (
                <div className="flex justify-between text-[#10B981] font-bold">
                  <span>ბონუს ქულით გადახდა:</span>
                  <span>-{cartBonusUsedGel} ₾</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-[#0B132B] pt-2 border-t border-slate-200">
                <span>საბოლოო გადასახდელი:</span>
                <span>{cartTotalGel} ₾</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 rounded-2xl bg-[#3A86FF] hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-[#3A86FF]/25 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>შეკვეთის გაფორმება</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
