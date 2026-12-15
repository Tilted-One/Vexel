import React from 'react';
import {
  Cpu,
  Wrench,
  Droplets,
  ShieldCheck,
  Clock,
  Truck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';
import { SERVICES_CATALOG } from '../data/services';

export const HomeView: React.FC = () => {
  const { setActivePage, setAiSubTab, addServiceToCart, oilRecords } =
    useVexel();

  const sampleCar = oilRecords[0];
  const driven = sampleCar
    ? Math.max(0, sampleCar.currentMileage - sampleCar.mileageAtChange)
    : 4200;
  const remaining = sampleCar
    ? sampleCar.intervalKm - driven
    : 2800;

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B132B] via-[#1C2541] to-[#0B132B] text-white p-6 sm:p-10 lg:p-12 shadow-2xl border border-slate-800">
        {/* Background Glows */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#3A86FF]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#10B981]/15 blur-3xl" />

        <div className="relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3A86FF]/15 border border-[#3A86FF]/40 text-[#3A86FF] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI ავტოდიაგნოსტიკა და სმარტ ავტოსერვისი საქართველოში</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight">
              გაიგე პრობლემა წამებში, შეაკეთე{' '}
              <span className="text-[#3A86FF]">ადგილზე</span> ან{' '}
              <span className="text-[#10B981]">სერვისში</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              ატვირთე დაშბორდის ინდიკატორის ფოტო, ჩაწერე Check Engine კოდი ან
              გადაამოწმე VIN — Vexel AI წამებში დაადგენს მიზეზს, გამოთვლის ზუსტ
              ფასს ლარში და გამოგიგზავნის მობილურ ეკიპაჟს ან ევაკუატორს.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => {
                  setAiSubTab('dashboard-photo');
                  setActivePage('diagnostics');
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#3A86FF] hover:bg-blue-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-[#3A86FF]/30 transition-all cursor-pointer"
              >
                <Cpu className="w-5 h-5" />
                <span>AI დიაგნოსტიკის დაწყება</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActivePage('services')}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm sm:text-base transition-all cursor-pointer"
              >
                <Wrench className="w-4 h-4 text-[#FF9F1C]" />
                <span>6 სერვისის კატალოგი</span>
              </button>

              <button
                onClick={() => setActivePage('oil-tracker')}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-200 font-semibold text-sm sm:text-base transition-all cursor-pointer"
              >
                <Droplets className="w-4 h-4 text-[#10B981]" />
                <span>ზეთის აღრიცხვა</span>
              </button>
            </div>

            {/* Trust Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 max-w-lg">
              <div>
                <div className="text-2xl font-extrabold text-white">35 წთ</div>
                <div className="text-xs text-slate-400">საშუალო მოსვლის დრო თბილისში</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#10B981]">5%</div>
                <div className="text-xs text-slate-400">ქეშბექ ბონუსი ყველა შეკვეთაზე</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#FF9F1C]">6 თვე</div>
                <div className="text-xs text-slate-400">ოფიციალური გარანტია</div>
              </div>
            </div>
          </div>

          {/* Interactive Live Telemetry Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0B132B]/80 border border-slate-700/80 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#3A86FF]" />
                  <span className="text-sm font-bold">Vexel Live Telemetry</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  აქტიური სისტემა
                </span>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setAiSubTab('obd-decoder');
                    setActivePage('diagnostics');
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#1C2541] hover:bg-[#243054] border border-slate-700/80 transition-all text-left cursor-pointer"
                >
                  <div>
                    <div className="text-xs text-[#FF9F1C] font-bold">
                      AI OBD-II დეკოდერი
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      P0420, P0300, P0171 + ქართული სიმპტომები
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>

                <button
                  onClick={() => {
                    setAiSubTab('vin-scanner');
                    setActivePage('diagnostics');
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#1C2541] hover:bg-[#243054] border border-slate-700/80 transition-all text-left cursor-pointer"
                >
                  <div>
                    <div className="text-xs text-[#3A86FF] font-bold">
                      ტექპასპორტის OCR / VIN
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      ზეთის სიბლანტის და ფილტრების ავტო-შერჩევა
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>

                <div className="p-3.5 rounded-xl bg-[#1C2541]/70 border border-slate-700/60">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-semibold">
                      {sampleCar?.makeModel ?? 'Toyota Prius'} ({sampleCar?.plateNumber ?? 'VV-777-XX'})
                    </span>
                    <span className="text-emerald-300 font-bold">
                      დარჩა {remaining.toLocaleString()} კმ
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#3A86FF]"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round((driven / (sampleCar?.intervalKm || 7000)) * 100)
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Value Proposition */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-11 h-11 rounded-xl bg-[#3A86FF]/10 text-[#3A86FF] flex items-center justify-center mb-4">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#0B132B]">
            1. მყისიერი AI დიაგნოზი
          </h3>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            დაასკანერე პანელის ნიშანი ან ჩაწერე შეცდომის კოდი — წამებში მიიღებ
            ზუსტ განმარტებას, რისკის შეფასებას და რეკომენდებულ სერვისს.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-11 h-11 rounded-xl bg-[#FF9F1C]/15 text-[#FF9F1C] flex items-center justify-center mb-4">
            <Truck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#0B132B]">
            2. ადგილზე ან სერვისში გადაყვანა
          </h3>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            მარტივ პრობლემებს ჩვენი მობილური ეკიპაჟი ადგილზე აგვარებს; რთულ
            შემთხვევაში კი ევაკუატორით გადაგვყავს სერვისში და გიბრუნებთ უკან.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-11 h-11 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#0B132B]">
            3. გამჭვირვალე ფასი და ციფრული წიგნაკი
          </h3>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            ფასი ფიქსირებულია შეკვეთამდე. თითოეული სერვისი ავტომატურად აისახება
            ზეთისა და გარბენის ციფრულ ისტორიაში + გერიცხება 5% ბონუსი.
          </p>
        </div>
      </section>

      {/* Popular Services Preview */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B132B]">
              პოპულარული სერვისები
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              ფიქსირებული ტარიფები ლარში და სწრაფი გამოძახება თბილისში
            </p>
          </div>
          <button
            onClick={() => setActivePage('services')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3A86FF] hover:text-blue-700 cursor-pointer"
          >
            <span>ყველა 6 სერვისის ნახვა</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {SERVICES_CATALOG.slice(0, 3).map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm hover:border-[#3A86FF]/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-[#1C2541]">
                    {service.modeTag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    {service.etaText}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0B132B] leading-snug">
                  {service.title}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {service.highlights.slice(0, 2).map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-slate-600"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xl font-extrabold text-[#0B132B]">
                    {service.basePrice} ₾
                  </span>
                  {service.isStartingPrice && (
                    <span className="text-xs text-slate-500 ml-1">-დან</span>
                  )}
                </div>
                <button
                  onClick={() => addServiceToCart(service)}
                  className="px-4 py-2 rounded-xl bg-[#0B132B] hover:bg-[#3A86FF] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  კალათაში დამატება
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
