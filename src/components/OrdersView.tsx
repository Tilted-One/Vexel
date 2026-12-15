import React from 'react';
import {
  ClipboardList,
  CheckCircle2,
  Truck,
  Wrench,
  Smartphone,
  Receipt,
  UserCheck,
  Phone,
  ArrowRight,
  AlertTriangle,
  RefreshCw,
  CloudRain,
  Droplets,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';
import { OrderStatusStep } from '../types/vexel';

const TRACKER_STEPS: { step: OrderStatusStep; label: string }[] = [
  { step: 1, label: 'შეკვეთა დადასტურებულია' },
  { step: 2, label: 'ეკიპაჟი გზაშია' },
  { step: 3, label: 'მიმდინარეობს სამუშაო' },
  { step: 4, label: 'დასრულებულია' },
];

export const OrdersView: React.FC = () => {
  const {
    orders,
    activeOrderId,
    setActiveOrderId,
    advanceOrderStatus,
    triggerOrderScenario,
    syncOrderOilToTracker,
    setActivePage,
  } = useVexel();

  const activeOrder =
    orders.find((o) => o.id === activeOrderId) ?? orders[0] ?? null;

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="bg-[#0B132B] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#3A86FF] uppercase tracking-wider mb-1.5">
            <ClipboardList className="w-4 h-4" />
            <span>შეკვეთების მართვა და ლაივ ტრეკერი</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            ჩემი შეკვეთები და ოპერაციული სტატუსი
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            აკონტროლეთ ეკიპაჟის მარშრუტი, ნახეთ SMS/ელექტრონული ქვითარი და დატესტეთ სერვისის ლაივ სცენარები
          </p>
        </div>
        <button
          onClick={() => setActivePage('services')}
          className="px-5 py-3 rounded-2xl bg-[#3A86FF] hover:bg-blue-500 text-white text-sm font-bold cursor-pointer shrink-0 self-start sm:self-auto"
        >
          ახალი შეკვეთის დამატება
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <ClipboardList className="w-10 h-10 text-slate-400 mx-auto" />
          <div className="text-lg font-bold text-[#0B132B]">
            შეკვეთები ჯერ არ არის
          </div>
          <button
            onClick={() => setActivePage('services')}
            className="px-5 py-2.5 rounded-xl bg-[#3A86FF] text-white text-sm font-bold cursor-pointer"
          >
            სერვისების არჩევა
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Order List */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-bold text-slate-600 uppercase tracking-wider px-1">
              შეკვეთების ისტორია ({orders.length})
            </div>
            {orders.map((order) => {
              const isSelected = activeOrder?.id === order.id;
              return (
                <button
                  key={order.id}
                  onClick={() => setActiveOrderId(order.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B132B] text-white border-[#3A86FF] shadow-md'
                      : 'bg-white text-[#0B132B] border-slate-200 hover:border-[#3A86FF]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-[#3A86FF]">
                      #{order.id}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        order.statusStep === 4
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      {TRACKER_STEPS[order.statusStep - 1].label}
                    </span>
                  </div>
                  <div className="font-bold text-sm mt-1">
                    {order.plateOrVin} • {order.district}
                  </div>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span
                      className={
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }
                    >
                      {order.createdAt}
                    </span>
                    <span className="font-extrabold">{order.totalPaidGel} ₾</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Order Detail */}
          {activeOrder && (
            <div className="lg:col-span-8 space-y-6">
              {/* Live 4-Step Tracker Card */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#0B132B] text-white font-mono text-xs font-extrabold">
                        #{activeOrder.id}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {activeOrder.serviceFormat} • {activeOrder.district}
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#0B132B] mt-1.5">
                      ლაივ შეკვეთის ტრეკერი
                    </h2>
                  </div>

                  {activeOrder.statusStep < 4 && (
                    <button
                      onClick={() => advanceOrderStatus(activeOrder.id)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3A86FF] hover:bg-blue-600 text-white text-xs font-bold cursor-pointer"
                    >
                      <span>შემდეგ ეტაპზე გადასვლა</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Progress Steps */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {TRACKER_STEPS.map((st) => {
                    const done = activeOrder.statusStep >= st.step;
                    const current = activeOrder.statusStep === st.step;
                    return (
                      <div
                        key={st.step}
                        className={`p-3 rounded-2xl border transition-all ${
                          current
                            ? 'bg-blue-50 border-[#3A86FF]'
                            : done
                            ? 'bg-emerald-50 border-emerald-200'
                            : 'bg-slate-50 border-slate-200 opacity-65'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold ${
                              done
                                ? 'bg-[#10B981] text-white'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {done ? '✓' : st.step}
                          </span>
                          {current && (
                            <span className="w-2 h-2 rounded-full bg-[#3A86FF] animate-ping" />
                          )}
                        </div>
                        <div className="text-xs font-bold text-[#0B132B] leading-snug">
                          {st.step}. {st.label}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Technician Info */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#1C2541] text-[#10B981] flex items-center justify-center">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">
                        დანიშნული Vexel ტექნიკოსი:
                      </div>
                      <div className="text-sm font-extrabold text-[#0B132B]">
                        {activeOrder.technicianName}
                      </div>
                      <div className="text-xs text-[#3A86FF] font-semibold">
                        სტატუსი: {activeOrder.technicianEta}
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-[#0B132B]">
                    <Phone className="w-3.5 h-3.5 text-[#3A86FF]" />
                    <span>{activeOrder.technicianPhone}</span>
                  </div>
                </div>

                {/* Oil Tracker Sync Offer if Oil Package Ordered */}
                {activeOrder.hasOilPackage && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-emerald-900">
                      <Droplets className="w-5 h-5 text-[#10B981] shrink-0" />
                      <span>
                        {activeOrder.oilSyncedToTracker
                          ? 'ზეთის შეცვლის ჩანაწერი უკვე განახლდა ციფრულ წიგნაკში!'
                          : 'ამ შეკვეთაში შედის ზეთის შეცვლის პაკეტი — გსურთ ავტომატურად განაახლოთ ზეთის აღრიცხვა?'}
                      </span>
                    </div>
                    {!activeOrder.oilSyncedToTracker && (
                      <button
                        onClick={() => syncOrderOilToTracker(activeOrder.id)}
                        className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                      >
                        ზეთის აღრიცხვის განახლება
                      </button>
                    )}
                  </div>
                )}

                {/* 3 Operational Scenario Simulator Buttons */}
                <div className="pt-2 border-t border-slate-100 space-y-2.5">
                  <div className="text-xs font-bold text-slate-700">
                    ოპერაციული რისკებისა და ცვლილებების სიმულატორი (Demo):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => triggerOrderScenario(activeOrder.id, 'tow')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold cursor-pointer"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>სიმულაცია: საჭიროა სერვისში გადაყვანა</span>
                    </button>

                    <button
                      onClick={() =>
                        triggerOrderScenario(activeOrder.id, 'refund')
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-xs font-bold cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>
                        სიმულაცია: AI კოდის კორექტირება და თანხის ნაწილობრივი დაბრუნება
                      </span>
                    </button>

                    <button
                      onClick={() =>
                        triggerOrderScenario(activeOrder.id, 'weather')
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold cursor-pointer"
                    >
                      <CloudRain className="w-3.5 h-3.5" />
                      <span>
                        სიმულაცია: ამინდის გამო დაგვიანება + 15 ₾ ბონუსი
                      </span>
                    </button>
                  </div>

                  {activeOrder.scenarioEvents.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {activeOrder.scenarioEvents.map((evt) => (
                        <div
                          key={evt.id}
                          className="p-3.5 rounded-2xl bg-[#0B132B] text-white text-xs space-y-1 border border-slate-700"
                        >
                          <div className="flex items-center justify-between font-bold text-[#FF9F1C]">
                            <span className="flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              {evt.titleKa}
                            </span>
                            <span className="text-slate-400">
                              {evt.timestamp}
                            </span>
                          </div>
                          <p className="text-slate-300 leading-relaxed">
                            {evt.descriptionKa}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* SMS & Electronic Receipt Preview */}
              <div className="grid md:grid-cols-2 gap-5">
                {/* SMS Preview */}
                <div className="rounded-3xl bg-[#0B132B] text-white p-5 border border-slate-800 shadow-sm space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                    <span className="inline-flex items-center gap-1.5 font-bold text-white">
                      <Smartphone className="w-4 h-4 text-[#3A86FF]" />
                      SMS დადასტურების პრევიუ
                    </span>
                    <span>{activeOrder.phone}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#1C2541] text-xs leading-relaxed space-y-2">
                    <p className="font-bold text-[#10B981]">
                      VEXEL: შეკვეთა #{activeOrder.id} მიღებულია!
                    </p>
                    <p>
                      მომხმარებელი: {activeOrder.customerName} | ავტო:{' '}
                      {activeOrder.plateOrVin}.
                    </p>
                    <p>
                      გადახდილია: <strong>{activeOrder.totalPaidGel} ₾</strong> (
                      {activeOrder.paymentLabelKa}). დაგერიცხათ{' '}
                      <strong className="text-[#10B981]">
                        +{activeOrder.bonusEarnedGel} ₾
                      </strong>{' '}
                      ბონუსი.
                    </p>
                    <p>
                      ტექნიკოსი: {activeOrder.technicianName} (
                      {activeOrder.technicianPhone}). მისამართი:{' '}
                      {activeOrder.district}, {activeOrder.address}.
                    </p>
                  </div>
                </div>

                {/* Electronic Receipt */}
                <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B132B]">
                      <Receipt className="w-4 h-4 text-[#3A86FF]" />
                      ელექტრონული ქვითარი
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#10B981]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      გადახდილია
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {activeOrder.items.map((item) => {
                      const effectiveUnit = item.discountPercent
                        ? Math.round(
                            item.unitPrice * (1 - item.discountPercent / 100)
                          )
                        : item.unitPrice;
                      return (
                        <div
                          key={item.id}
                          className="flex justify-between gap-2 text-slate-700"
                        >
                          <span className="truncate">
                            <Wrench className="w-3 h-3 inline mr-1 text-slate-400" />
                            {item.title} ×{item.quantity}
                            {item.discountPercent ? (
                              <span className="ml-1 text-[10px] font-bold text-[#10B981]">
                                (-{item.discountPercent}%)
                              </span>
                            ) : null}
                          </span>
                          <span className="font-bold shrink-0">
                            {effectiveUnit * item.quantity} ₾
                          </span>
                        </div>
                      );
                    })}
                    {activeOrder.discountGel > 0 && (
                      <div className="flex justify-between text-[#10B981] font-bold">
                        <span>ფასდაკლება:</span>
                        <span>-{activeOrder.discountGel} ₾</span>
                      </div>
                    )}
                    {activeOrder.bonusUsedGel > 0 && (
                      <div className="flex justify-between text-[#10B981] font-bold">
                        <span>გამოყენებული ბონუსი:</span>
                        <span>-{activeOrder.bonusUsedGel} ₾</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-extrabold text-[#0B132B] pt-2 border-t border-slate-100">
                      <span>სულ გადახდილი:</span>
                      <span>{activeOrder.totalPaidGel} ₾</span>
                    </div>
                    <div className="text-[11px] text-slate-500 pt-1">
                      მეთოდი: {activeOrder.paymentLabelKa}
                      {activeOrder.b2bCompanyName &&
                        ` • ${activeOrder.b2bCompanyName} (ს/კ ${activeOrder.b2bTaxId})`}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
