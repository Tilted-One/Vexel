import React, { useState } from 'react';
import {
  ShoppingCart,
  CheckCircle2,
  Clock,
  MapPin,
  Truck,
  Wrench,
  Cpu,
  Droplets,
  Disc,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES_CATALOG } from '../data/services';
import { useVexel } from '../context/VexelContext';
import { ServiceCatalogItem } from '../types/vexel';

const ServiceHeaderIllustration: React.FC<{ serviceId: string }> = ({
  serviceId,
}) => {
  switch (serviceId) {
    case 'mobile-diagnostics':
      return (
        <div className="h-28 bg-gradient-to-r from-[#0B132B] to-[#1C2541] p-4 flex items-center justify-between relative overflow-hidden">
          <svg
            className="absolute right-0 top-0 h-full opacity-20"
            viewBox="0 0 180 100"
            fill="none"
          >
            <path
              d="M0 55H45L60 22L80 82L100 35L118 55H180"
              stroke="#3A86FF"
              strokeWidth="4"
            />
          </svg>
          <div className="w-12 h-12 rounded-2xl bg-[#3A86FF]/20 border border-[#3A86FF]/40 text-[#3A86FF] flex items-center justify-center">
            <Cpu className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#3A86FF] text-white z-10">
            ადგილზე მოსვლა
          </span>
        </div>
      );
    case 'service-center-diagnostics':
      return (
        <div className="h-28 bg-gradient-to-r from-[#1C2541] to-[#0B132B] p-4 flex items-center justify-between relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#FF9F1C]/20 border border-[#FF9F1C]/40 text-[#FF9F1C] flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#FF9F1C] text-[#0B132B] z-10">
            სერვისში გადაყვანა
          </span>
        </div>
      );
    case 'oil-filter-package':
      return (
        <div className="h-28 bg-gradient-to-r from-[#0B132B] to-[#132a3e] p-4 flex items-center justify-between relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] flex items-center justify-center">
            <Droplets className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#10B981] text-[#0B132B] z-10">
            ადგილზე / სერვისში
          </span>
        </div>
      );
    case 'brake-wear-service':
      return (
        <div className="h-28 bg-gradient-to-r from-[#0B132B] to-[#23192d] p-4 flex items-center justify-between relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-400/40 text-rose-400 flex items-center justify-center">
            <Disc className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/15 text-white border border-white/20 z-10">
            ადგილზე / სერვისში
          </span>
        </div>
      );
    case 'mobile-quick-repair':
      return (
        <div className="h-28 bg-gradient-to-r from-[#0B132B] to-[#1C2541] p-4 flex items-center justify-between relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#3A86FF]/20 border border-[#3A86FF]/40 text-[#3A86FF] flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#3A86FF] text-white z-10">
            ადგილზე მოსვლა
          </span>
        </div>
      );
    default:
      return (
        <div className="h-28 bg-gradient-to-r from-[#1C2541] to-[#0B132B] p-4 flex items-center justify-between relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#FF9F1C]/20 border border-[#FF9F1C]/40 text-[#FF9F1C] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#FF9F1C] text-[#0B132B] z-10">
            სერვისში გადაყვანა
          </span>
        </div>
      );
  }
};

const ServiceCard: React.FC<{ service: ServiceCatalogItem }> = ({ service }) => {
  const { addServiceToCart } = useVexel();

  const [selectedIds, setSelectedIds] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    service.optionGroups.forEach((g) => {
      if (g.options[0]) init[g.key] = g.options[0].id;
    });
    return init;
  });

  const [justAdded, setJustAdded] = useState(false);

  const deltaSum = service.optionGroups.reduce((acc, group) => {
    const chosen = group.options.find((o) => o.id === selectedIds[group.key]);
    return acc + (chosen?.priceDelta ?? 0);
  }, 0);

  const calculatedPrice = service.basePrice + deltaSum;

  const handleAdd = () => {
    addServiceToCart(service, selectedIds, calculatedPrice);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between">
      <div>
        <ServiceHeaderIllustration serviceId={service.id} />

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-[#3A86FF]">
              სერვისი #{service.number}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {service.etaText}
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-[#0B132B] leading-snug">
            {service.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {service.description}
          </p>

          <ul className="space-y-1.5 pt-1">
            {service.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-700"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Configurable Options */}
          {service.optionGroups.map((group) => (
            <div key={group.key} className="space-y-1.5 pt-2">
              <label className="block text-xs font-bold text-[#1C2541]">
                {group.label}:
              </label>
              <select
                value={selectedIds[group.key] ?? ''}
                onChange={(e) =>
                  setSelectedIds((prev) => ({
                    ...prev,
                    [group.key]: e.target.value,
                  }))
                }
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-[#0B132B] focus:border-[#3A86FF] outline-none cursor-pointer"
              >
                {group.options.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}{' '}
                    {opt.priceDelta > 0 ? `(+${opt.priceDelta} ₾)` : ''}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Price & CTA */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <div className="text-[11px] text-slate-500 font-medium">
            საბოლოო ფასი
          </div>
          <div className="text-2xl font-extrabold text-[#0B132B]">
            {calculatedPrice} ₾
          </div>
        </div>

        <button
          onClick={handleAdd}
          className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            justAdded
              ? 'bg-[#10B981] text-white'
              : 'bg-[#0B132B] hover:bg-[#3A86FF] text-white'
          }`}
        >
          {justAdded ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>დამატებულია!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>კალათაში დამატება</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export const ServicesView: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'all' | 'onsite' | 'tow'>('all');

  const filteredServices = SERVICES_CATALOG.filter((s) => {
    if (filterMode === 'all') return true;
    if (filterMode === 'onsite') {
      return (
        s.modeTag === 'ადგილზე მოსვლა' || s.modeTag === 'ადგილზე / სერვისში'
      );
    }
    return (
      s.modeTag === 'სერვისში გადაყვანა' || s.modeTag === 'ადგილზე / სერვისში'
    );
  });

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-[#0B132B] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FF9F1C] uppercase tracking-wider mb-1.5">
            <Wrench className="w-4 h-4" />
            <span>Vexel სერვისების კატალოგი</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            6 ძირითადი სერვისი ფიქსირებული ფასებით
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            აირჩიეთ სასურველი პაკეტი, მოარგეთ პარამეტრები და გამოიძახეთ ადგილზე ან სერვისში გადაყვანით
          </p>
        </div>

        {/* Mode Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filterMode === 'all'
                ? 'bg-[#3A86FF] text-white'
                : 'bg-[#1C2541] text-slate-300 hover:text-white'
            }`}
          >
            ყველა (6)
          </button>
          <button
            onClick={() => setFilterMode('onsite')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filterMode === 'onsite'
                ? 'bg-[#3A86FF] text-white'
                : 'bg-[#1C2541] text-slate-300 hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>ადგილზე მოსვლა</span>
          </button>
          <button
            onClick={() => setFilterMode('tow')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              filterMode === 'tow'
                ? 'bg-[#3A86FF] text-white'
                : 'bg-[#1C2541] text-slate-300 hover:text-white'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>სერვისში გადაყვანა</span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};
