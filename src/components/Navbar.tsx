import React, { useState } from 'react';
import {
  ShoppingCart,
  Cpu,
  Wrench,
  Droplets,
  ClipboardList,
  Home,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';
import { PageTab } from '../types/vexel';
import { VexelLogo } from './VexelLogo';

const NAV_ITEMS: { id: PageTab; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'მთავარი', icon: <Home className="w-4 h-4" /> },
  { id: 'diagnostics', label: 'AI დიაგნოსტიკა', icon: <Cpu className="w-4 h-4" /> },
  { id: 'services', label: 'სერვისები', icon: <Wrench className="w-4 h-4" /> },
  { id: 'oil-tracker', label: 'ზეთის აღრიცხვა', icon: <Droplets className="w-4 h-4" /> },
  { id: 'orders', label: 'ჩემი შეკვეთები', icon: <ClipboardList className="w-4 h-4" /> },
];

export const Navbar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    cartItemCount,
    setIsCartOpen,
    bonusPoints,
    orders,
  } = useVexel();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: PageTab) => {
    setActivePage(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B132B]/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="text-left focus:outline-none cursor-pointer"
          >
            <VexelLogo />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#3A86FF] text-white shadow-md shadow-[#3A86FF]/25'
                      : 'text-slate-300 hover:text-white hover:bg-[#1C2541]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.id === 'orders' && orders.length > 0 && (
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#1C2541] text-[#3A86FF]'
                      }`}
                    >
                      {orders.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Bonus points pill */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C2541] border border-emerald-500/30 text-xs font-semibold text-emerald-300"
              title="დაგროვილი 5% ქეშბექ ბონუსი"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
              <span>ბონუსი: {bonusPoints} ₾</span>
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="კალათის გახსნა"
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1C2541] hover:bg-[#263257] border border-slate-700 text-white text-sm font-semibold transition-all cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4 text-[#3A86FF]" />
              <span className="hidden sm:inline">კალათა</span>
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold rounded-full ${
                  cartItemCount > 0
                    ? 'bg-[#FF9F1C] text-[#0B132B]'
                    : 'bg-slate-700 text-slate-300'
                }`}
              >
                {cartItemCount}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-[#1C2541] text-slate-200 hover:text-white cursor-pointer"
              aria-label="მენიუ"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B132B] border-t border-slate-800 px-4 py-3 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#3A86FF] text-white'
                    : 'text-slate-300 hover:bg-[#1C2541]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  {item.label}
                </span>
                {item.id === 'orders' && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/10">
                    {orders.length}
                  </span>
                )}
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-emerald-300 px-2">
            <span>დაგროვილი Vexel ბონუსი:</span>
            <span className="font-bold">{bonusPoints} ₾</span>
          </div>
        </div>
      )}
    </header>
  );
};
