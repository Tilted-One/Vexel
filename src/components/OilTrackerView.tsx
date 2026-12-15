import React, { useEffect, useState } from 'react';
import {
  Droplets,
  Plus,
  Trash2,
  Edit3,
  Bell,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Mail,
  Smartphone,
  X,
  Car,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';
import { getServiceById } from '../data/services';
import { OilViscosity, VehicleOilRecord } from '../types/vexel';

const VISCOSITIES: OilViscosity[] = [
  '0W-20',
  '5W-30',
  '5W-40',
  '5W-20',
  '0W-40',
  '10W-40',
];

export const OilTrackerView: React.FC = () => {
  const {
    oilRecords,
    selectedOilCarId,
    setSelectedOilCarId,
    addOilRecord,
    updateOilRecord,
    deleteOilRecord,
    updateVehicleMileage,
    addServiceToCart,
    setPreferredPlateOrVin,
    setIsCartOpen,
    showToast,
  } = useVexel();

  const activeCar =
    oilRecords.find((r) => r.id === selectedOilCarId) ?? oilRecords[0] ?? null;

  const [mileageDraft, setMileageDraft] = useState<string>(
    activeCar ? String(activeCar.currentMileage) : ''
  );

  useEffect(() => {
    if (activeCar) {
      setMileageDraft(String(activeCar.currentMileage));
    }
  }, [activeCar?.id, activeCar?.currentMileage]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);

  const [formState, setFormState] = useState<Omit<VehicleOilRecord, 'id'>>({
    plateNumber: '',
    vin: '',
    makeModel: '',
    lastChangeDate: new Date().toISOString().slice(0, 10),
    mileageAtChange: 100000,
    currentMileage: 102500,
    oilBrand: 'Motul 8100 5W-30',
    viscosity: '5W-30',
    filtersReplaced: { oil: true, air: true, cabin: false },
    intervalKm: 7000,
  });

  const openAddForm = () => {
    setEditingId(null);
    setFormState({
      plateNumber: '',
      vin: '',
      makeModel: '',
      lastChangeDate: new Date().toISOString().slice(0, 10),
      mileageAtChange: 95000,
      currentMileage: 96400,
      oilBrand: 'Motul Hybrid 0W-20',
      viscosity: '0W-20',
      filtersReplaced: { oil: true, air: true, cabin: true },
      intervalKm: 7000,
    });
    setIsFormOpen(true);
  };

  const openEditForm = (car: VehicleOilRecord) => {
    setEditingId(car.id);
    setFormState({
      plateNumber: car.plateNumber,
      vin: car.vin,
      makeModel: car.makeModel,
      lastChangeDate: car.lastChangeDate,
      mileageAtChange: car.mileageAtChange,
      currentMileage: car.currentMileage,
      oilBrand: car.oilBrand,
      viscosity: car.viscosity,
      filtersReplaced: { ...car.filtersReplaced },
      intervalKm: car.intervalKm,
    });
    setIsFormOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.plateNumber.trim() || !formState.makeModel.trim()) {
      showToast('შეიყვანეთ სახელმწიფო ნომერი და მარკა/მოდელი');
      return;
    }
    const cleanRecord = {
      ...formState,
      plateNumber: formState.plateNumber.toUpperCase().trim(),
      vin: formState.vin.toUpperCase().trim() || 'VIN-არ-არის-მითითებული',
      currentMileage: Math.max(
        formState.mileageAtChange,
        formState.currentMileage
      ),
    };
    if (editingId) {
      updateOilRecord({ id: editingId, ...cleanRecord });
      showToast('ავტომობილის მონაცემები განახლდა');
    } else {
      addOilRecord(cleanRecord);
      showToast('ახალი ავტომობილი დაემატა ზეთის აღრიცხვაში');
    }
    setIsFormOpen(false);
  };

  const getCarMetrics = (car: VehicleOilRecord) => {
    const drivenKm = Math.max(0, car.currentMileage - car.mileageAtChange);
    const remainingKm = car.intervalKm - drivenKm;
    const progressPercent = Math.min(
      100,
      Math.round((drivenKm / Math.max(1, car.intervalKm)) * 100)
    );
    // Assume ~45 km/day average Tbilisi driving for estimated days left
    const estimatedDaysLeft = Math.max(0, Math.round(remainingKm / 45));

    let status: 'safe' | 'soon' | 'overdue' = 'safe';
    if (remainingKm <= 0) {
      status = 'overdue';
    } else if (remainingKm <= 700 || progressPercent >= 88) {
      status = 'soon';
    }

    return {
      drivenKm,
      remainingKm,
      progressPercent,
      estimatedDaysLeft,
      status,
    };
  };

  const handleOneClickReorder = (car: VehicleOilRecord) => {
    const oilSvc = getServiceById('oil-filter-package');
    const visOpt =
      oilSvc.optionGroups[0]?.options.find((o) => o.id === car.viscosity) ??
      oilSvc.optionGroups[0]?.options[0];
    const baseUnitPrice = oilSvc.basePrice + (visOpt?.priceDelta ?? 0);

    setPreferredPlateOrVin(car.plateNumber);
    addServiceToCart(
      oilSvc,
      {
        viscosity: car.viscosity,
        format: 'onsite',
      },
      baseUnitPrice,
      10,
      `ლოიალობის 10% ფასდაკლება (${car.makeModel} • ${car.plateNumber})`
    );
    setIsCartOpen(true);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="bg-[#0B132B] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#10B981] uppercase tracking-wider mb-1.5">
            <Droplets className="w-4 h-4" />
            <span>ციფრული სერვისის წიგნაკი</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            ზეთის შეცვლის აღრიცხვა და ჭკვიანი შეხსენება
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            აკონტროლეთ გარბენი რეალურ დროში, მიიღეთ ავტომატური SMS/Email შეტყობინება და განაახლეთ სერვისი 10% ფასდაკლებით
          </p>
        </div>
        <button
          onClick={openAddForm}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#3A86FF] hover:bg-blue-500 text-white text-sm font-bold shadow-lg shadow-[#3A86FF]/25 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>ავტომობილის დამატება</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Saved Vehicles List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider px-1">
            შენახული ავტომობილები ({oilRecords.length})
          </div>
          {oilRecords.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3">
              <Car className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm text-slate-600">
                ავტომობილი ჯერ არ არის დამატებული
              </p>
              <button
                onClick={openAddForm}
                className="px-4 py-2 rounded-xl bg-[#3A86FF] text-white text-xs font-bold cursor-pointer"
              >
                პირველი ავტომობილის დამატება
              </button>
            </div>
          ) : (
            oilRecords.map((car) => {
              const m = getCarMetrics(car);
              const isSelected = activeCar?.id === car.id;
              return (
                <div
                  key={car.id}
                  onClick={() => setSelectedOilCarId(car.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B132B] text-white border-[#3A86FF] shadow-md'
                      : 'bg-white text-[#0B132B] border-slate-200 hover:border-[#3A86FF]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded-md mb-1 ${
                          isSelected
                            ? 'bg-white/15 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {car.plateNumber}
                      </span>
                      <div className="font-bold text-sm">{car.makeModel}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {car.oilBrand} ({car.viscosity})
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                        m.status === 'safe'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : m.status === 'soon'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-rose-500/20 text-rose-400'
                      }`}
                    >
                      {m.status === 'safe'
                        ? 'უსაფრთხო'
                        : m.status === 'soon'
                        ? 'მალე უწევს'
                        : 'ვადაგადაცილებული'}
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 w-full rounded-full bg-slate-700/30 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        m.status === 'safe'
                          ? 'bg-[#10B981]'
                          : m.status === 'soon'
                          ? 'bg-[#FF9F1C]'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${m.progressPercent}%` }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Active Car Telemetry & Controls */}
        <div className="lg:col-span-8">
          {activeCar ? (
            (() => {
              const metrics = getCarMetrics(activeCar);
              const maxSlider = activeCar.mileageAtChange + activeCar.intervalKm + 1500;
              return (
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-lg bg-[#0B132B] text-white font-mono text-xs font-bold">
                          {activeCar.plateNumber}
                        </span>
                        <span className="text-xs font-mono text-slate-500">
                          VIN: {activeCar.vin}
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B132B] mt-2">
                        {activeCar.makeModel}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditForm(activeCar)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>რედაქტირება</span>
                      </button>
                      <button
                        onClick={() => {
                          deleteOilRecord(activeCar.id);
                          showToast('ჩანაწერი წაიშალა');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-xs font-bold text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>წაშლა</span>
                      </button>
                    </div>
                  </div>

                  {/* Status Banner & Progress */}
                  <div
                    className={`p-5 rounded-2xl border space-y-3 ${
                      metrics.status === 'safe'
                        ? 'bg-emerald-50 border-emerald-200'
                        : metrics.status === 'soon'
                        ? 'bg-amber-50 border-amber-200'
                        : 'bg-rose-50 border-rose-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base">
                        {metrics.status === 'safe' && (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                            <span className="text-emerald-900">
                              სტატუსი: უსაფრთხო — ზეთი კარგ მდგომარეობაშია
                            </span>
                          </>
                        )}
                        {metrics.status === 'soon' && (
                          <>
                            <AlertTriangle className="w-5 h-5 text-[#FF9F1C]" />
                            <span className="text-amber-900">
                              სტატუსი: მოახლოებულია შეცვლა!
                            </span>
                          </>
                        )}
                        {metrics.status === 'overdue' && (
                          <>
                            <ShieldAlert className="w-5 h-5 text-rose-600" />
                            <span className="text-rose-900">
                              სტატუსი: ვადაგადაცილებულია! დაუყოვნებლივ შეცვალეთ ზეთი
                            </span>
                          </>
                        )}
                      </div>

                      <div className="text-sm font-extrabold text-[#0B132B]">
                        {metrics.drivenKm.toLocaleString()} /{' '}
                        {activeCar.intervalKm.toLocaleString()} კმ ({metrics.progressPercent}%)
                      </div>
                    </div>

                    <div className="h-3.5 w-full rounded-full bg-white/80 overflow-hidden border border-black/5">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          metrics.status === 'safe'
                            ? 'bg-[#10B981]'
                            : metrics.status === 'soon'
                            ? 'bg-[#FF9F1C]'
                            : 'bg-rose-600'
                        }`}
                        style={{ width: `${metrics.progressPercent}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-1 text-center sm:text-left">
                      <div>
                        <div className="text-[11px] text-slate-600">
                          დარჩენილი გარბენი
                        </div>
                        <div className="text-lg font-extrabold text-[#0B132B]">
                          {metrics.remainingKm >= 0
                            ? `${metrics.remainingKm.toLocaleString()} კმ`
                            : `-${Math.abs(metrics.remainingKm).toLocaleString()} კმ`}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-600">
                          დარჩენილი სავარაუდო დრო
                        </div>
                        <div className="text-lg font-extrabold text-[#0B132B]">
                          {metrics.remainingKm <= 0
                            ? '0 დღე'
                            : `~${metrics.estimatedDaysLeft} დღე`}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-600">
                          შემდეგი შეცვლა (კმ)
                        </div>
                        <div className="text-lg font-extrabold text-[#0B132B]">
                          {(
                            activeCar.mileageAtChange + activeCar.intervalKm
                          ).toLocaleString()}{' '}
                          კმ
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Odometer Updater */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-sm font-bold text-[#0B132B]">
                        ოდომეტრის (მიმდინარე გარბენის) განახლება:
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={activeCar.mileageAtChange}
                          value={mileageDraft}
                          onChange={(e) => {
                            const val = e.target.value;
                            setMileageDraft(val);
                            const parsed = Number(val);
                            if (val !== '' && !Number.isNaN(parsed) && parsed >= activeCar.mileageAtChange) {
                              updateVehicleMileage(activeCar.id, parsed);
                            }
                          }}
                          onBlur={() => {
                            const parsed = Number(mileageDraft);
                            const clamped =
                              mileageDraft === '' || Number.isNaN(parsed)
                                ? activeCar.mileageAtChange
                                : Math.max(activeCar.mileageAtChange, parsed);
                            updateVehicleMileage(activeCar.id, clamped);
                            setMileageDraft(String(clamped));
                          }}
                          aria-label="მიმდინარე გარბენი"
                          className="w-32 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-sm font-extrabold text-[#0B132B] text-right focus:border-[#3A86FF] outline-none"
                        />
                        <span className="text-xs font-bold text-slate-500">
                          კმ
                        </span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={activeCar.mileageAtChange}
                      max={maxSlider}
                      step={50}
                      value={Math.min(maxSlider, activeCar.currentMileage)}
                      onChange={(e) =>
                        updateVehicleMileage(activeCar.id, Number(e.target.value))
                      }
                      className="w-full accent-[#3A86FF] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>
                        შეცვლისას: {activeCar.mileageAtChange.toLocaleString()} კმ
                      </span>
                      <span>
                        ზღვარი:{' '}
                        {(
                          activeCar.mileageAtChange + activeCar.intervalKm
                        ).toLocaleString()}{' '}
                        კმ
                      </span>
                    </div>
                  </div>

                  {/* Oil & Filter Specs */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl border border-slate-200 space-y-2">
                      <div className="text-xs font-bold text-slate-500">
                        ჩასხმული ზეთი და თარიღი
                      </div>
                      <div className="text-sm font-extrabold text-[#0B132B]">
                        {activeCar.oilBrand} •{' '}
                        <span className="text-[#3A86FF]">
                          {activeCar.viscosity}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600">
                        ბოლო შეცვლის თარიღი:{' '}
                        <span className="font-semibold">
                          {activeCar.lastChangeDate}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-200 space-y-2">
                      <div className="text-xs font-bold text-slate-500">
                        შეცვლილი ფილტრები
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { key: 'oil', label: 'ზეთის ფილტრი' },
                          { key: 'air', label: 'ჰაერის ფილტრი' },
                          { key: 'cabin', label: 'სალონის ფილტრი' },
                        ].map((f) => {
                          const checked =
                            activeCar.filtersReplaced[
                              f.key as keyof typeof activeCar.filtersReplaced
                            ];
                          return (
                            <span
                              key={f.key}
                              className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                                checked
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-400 line-through'
                              }`}
                            >
                              {f.label}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={() => setIsReminderModalOpen(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#1C2541] hover:bg-[#263257] text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      <Bell className="w-4 h-4 text-[#FF9F1C]" />
                      <span>შეხსენების სიმულაცია (SMS / Email)</span>
                    </button>

                    <button
                      onClick={() => handleOneClickReorder(activeCar)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#10B981] hover:bg-emerald-600 text-white text-sm font-bold shadow-lg shadow-emerald-500/20 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>
                        ერთი კლიკით განმეორებითი შეკვეთა (10% ფასდაკლებით)
                      </span>
                    </button>
                  </div>
                </div>
              );
            })()
          ) : null}
        </div>
      </div>

      {/* Add / Edit Car Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-[#0B132B]">
                {editingId
                  ? 'ავტომობილის რედაქტირება'
                  : 'ახალი ავტომობილის დამატება'}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4 text-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    სახელმწიფო ნომერი *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.plateNumber}
                    onChange={(e) =>
                      setFormState({ ...formState, plateNumber: e.target.value })
                    }
                    placeholder="მაგ: VV-777-XX"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 uppercase font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    მარკა / მოდელი *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.makeModel}
                    onChange={(e) =>
                      setFormState({ ...formState, makeModel: e.target.value })
                    }
                    placeholder="მაგ: Subaru Forester 2016"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    VIN კოდი
                  </label>
                  <input
                    type="text"
                    maxLength={17}
                    value={formState.vin}
                    onChange={(e) =>
                      setFormState({ ...formState, vin: e.target.value })
                    }
                    placeholder="17-ნიშნა VIN"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 uppercase font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ბოლო შეცვლის თარიღი
                  </label>
                  <input
                    type="date"
                    value={formState.lastChangeDate}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        lastChangeDate: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    შეცვლისას გარბენი (კმ)
                  </label>
                  <input
                    type="number"
                    value={formState.mileageAtChange}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        mileageAtChange: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    მიმდინარე გარბენი (კმ)
                  </label>
                  <input
                    type="number"
                    value={formState.currentMileage}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        currentMileage: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    შეცვლის ინტერვალი (კმ)
                  </label>
                  <input
                    type="number"
                    value={formState.intervalKm}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        intervalKm: Number(e.target.value) || 7000,
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ზეთის მარკა
                  </label>
                  <input
                    type="text"
                    value={formState.oilBrand}
                    onChange={(e) =>
                      setFormState({ ...formState, oilBrand: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ზეთის სიბლანტე
                  </label>
                  <select
                    value={formState.viscosity}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        viscosity: e.target.value as OilViscosity,
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    {VISCOSITIES.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  შეცვლილი ფილტრები:
                </label>
                <div className="flex flex-wrap gap-4">
                  {[
                    { key: 'oil', label: 'ზეთის ფილტრი' },
                    { key: 'air', label: 'ჰაერის ფილტრი' },
                    { key: 'cabin', label: 'სალონის ფილტრი' },
                  ].map((f) => (
                    <label
                      key={f.key}
                      className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={
                          formState.filtersReplaced[
                            f.key as keyof typeof formState.filtersReplaced
                          ]
                        }
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            filtersReplaced: {
                              ...formState.filtersReplaced,
                              [f.key]: e.target.checked,
                            },
                          })
                        }
                        className="rounded accent-[#3A86FF]"
                      />
                      <span>{f.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 cursor-pointer"
                >
                  გაუქმება
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#3A86FF] text-white font-bold cursor-pointer"
                >
                  შენახვა
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SMS & Email Reminder Preview Modal */}
      {isReminderModalOpen && activeCar && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#FF9F1C]" />
                <h3 className="text-lg font-extrabold text-[#0B132B]">
                  ავტომატური შეხსენების სიმულაცია (SMS & Email)
                </h3>
              </div>
              <button
                onClick={() => setIsReminderModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(() => {
              const metrics = getCarMetrics(activeCar);
              return (
                <div className="grid md:grid-cols-2 gap-5">
                  {/* Phone SMS Mockup */}
                  <div className="rounded-3xl bg-[#0B132B] p-4 text-white border-4 border-slate-800 shadow-lg space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
                      <span className="inline-flex items-center gap-1 font-bold text-white">
                        <Smartphone className="w-3.5 h-3.5 text-[#3A86FF]" />
                        SMS შეტყობინება — Vexel
                      </span>
                      <span>ახლახანს</span>
                    </div>
                    <div className="bg-[#1C2541] rounded-2xl p-3.5 text-xs leading-relaxed space-y-2">
                      <p className="font-bold text-[#3A86FF]">VEXEL.GE</p>
                      <p>
                        გამარჯობა! თქვენი ავტომობილის ({activeCar.makeModel},{' '}
                        {activeCar.plateNumber}) ზეთის შეცვლამდე დარჩა{' '}
                        <span className="font-bold text-[#FF9F1C]">
                          {Math.max(0, metrics.remainingKm).toLocaleString()} კმ
                        </span>{' '}
                        (~{metrics.estimatedDaysLeft} დღე).
                      </p>
                      <p>
                        რეკომენდებული ზეთი: {activeCar.oilBrand} (
                        {activeCar.viscosity}). შეუკვეთეთ ადგილზე შეცვლა 10%
                        ლოიალობის ფასდაკლებით!
                      </p>
                    </div>
                  </div>

                  {/* Email Preview Mockup */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700 border-b border-slate-200 pb-2">
                      <Mail className="w-4 h-4 text-[#3A86FF]" />
                      <span>Email: ზეთის შეცვლის პერსონალური შეხსენება</span>
                    </div>
                    <div className="bg-white rounded-xl p-3.5 border border-slate-200 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <div className="font-bold text-[#0B132B]">
                        თემა: {activeCar.plateNumber} — ძრავის ზეთის სერვისის დროა
                      </div>
                      <p>
                        გამარჯობა, Vexel-ის ციფრული წიგნაკის მიხედვით თქვენს
                        ავტომობილს გავლილი აქვს{' '}
                        <strong>{metrics.drivenKm.toLocaleString()} კმ</strong>{' '}
                        ({activeCar.intervalKm.toLocaleString()} კმ ინტერვალიდან).
                      </p>
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold">
                        პრომო შეთავაზება: ერთი კლიკით განმეორებითი შეკვეთისას
                        მიიღეთ -10% ფასდაკლება და +5% ბონუსი!
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsReminderModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                დახურვა
              </button>
              <button
                onClick={() => {
                  setIsReminderModalOpen(false);
                  handleOneClickReorder(activeCar);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#10B981] text-white text-xs font-bold cursor-pointer"
              >
                განმეორებითი შეკვეთა (-10%)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
