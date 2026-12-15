import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Upload,
  Cpu,
  FileText,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Info,
  ShoppingCart,
  Sparkles,
  Search,
  Car,
  Droplets,
  ScanLine,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';
import {
  DASHBOARD_SYMBOLS,
  analyzeObdOrSymptom,
  SAMPLE_VIN_PROFILES,
  decodeVinString,
} from '../data/diagnosticsDb';
import { getServiceById } from '../data/services';
import {
  DashboardSymbolId,
  ObdDiagnosisResult,
  SeverityLevel,
  VinDecodeResult,
} from '../types/vexel';
import { DashboardSymbolIcon } from './DashboardSymbolIcon';

const SEVERITY_BADGE: Record<SeverityLevel, string> = {
  მაღალი: 'bg-rose-100 text-rose-700 border-rose-200',
  საშუალო: 'bg-amber-100 text-amber-800 border-amber-200',
  საინფორმაციო: 'bg-blue-100 text-blue-700 border-blue-200',
};

export const AiDiagnosticsView: React.FC = () => {
  const {
    aiSubTab,
    setAiSubTab,
    prefilledObd,
    obdAutoRunCounter,
    addServiceToCart,
    addOilRecord,
    setPreferredPlateOrVin,
    setActivePage,
    showToast,
  } = useVexel();

  // --- Tab 1: Dashboard Photo Scanner ---
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(
    null
  );
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [isScanningPhoto, setIsScanningPhoto] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [detectedSymbolId, setDetectedSymbolId] =
    useState<DashboardSymbolId | null>('check-engine');

  const activeSymbol = DASHBOARD_SYMBOLS.find(
    (s) => s.id === detectedSymbolId
  );

  const detectSymbolFromFilename = (name: string): DashboardSymbolId => {
    const lower = name.toLowerCase();
    for (const sym of DASHBOARD_SYMBOLS) {
      if (sym.keywords.some((kw) => lower.includes(kw))) {
        return sym.id;
      }
    }
    return 'check-engine';
  };

  const processUploadedImage = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('გთხოვთ ატვირთოთ მხოლოდ სურათის ფაილი (JPG, PNG, WEBP)');
      return;
    }
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    const url = URL.createObjectURL(file);
    setUploadedPreviewUrl(url);
    setUploadedFileName(file.name);
    setIsScanningPhoto(true);

    setTimeout(() => {
      const guessed = detectSymbolFromFilename(file.name);
      setDetectedSymbolId(guessed);
      setIsScanningPhoto(false);
    }, 1200);
  };

  const handleQuickSymbolTest = (id: DashboardSymbolId) => {
    setIsScanningPhoto(true);
    setTimeout(() => {
      setDetectedSymbolId(id);
      setIsScanningPhoto(false);
    }, 450);
  };

  // --- Tab 2: OBD-II & Georgian Symptom Decoder ---
  const [obdInput, setObdInput] = useState<string>(prefilledObd || 'P0420');
  const [isAnalyzingObd, setIsAnalyzingObd] = useState(false);
  const [obdResult, setObdResult] = useState<ObdDiagnosisResult | null>(() =>
    analyzeObdOrSymptom('P0420')
  );

  const runObdAnalysis = (queryText?: string) => {
    const q = (queryText ?? obdInput).trim();
    if (!q) {
      showToast('გთხოვთ შეიყვანოთ OBD-II კოდი ან აღწეროთ სიმპტომი');
      return;
    }
    setObdInput(q);
    setIsAnalyzingObd(true);
    setTimeout(() => {
      setObdResult(analyzeObdOrSymptom(q));
      setIsAnalyzingObd(false);
    }, 550);
  };

  useEffect(() => {
    if (obdAutoRunCounter > 0 && prefilledObd) {
      setObdInput(prefilledObd);
      setIsAnalyzingObd(true);
      const t = setTimeout(() => {
        setObdResult(analyzeObdOrSymptom(prefilledObd));
        setIsAnalyzingObd(false);
      }, 600);
      return () => clearTimeout(t);
    }
  }, [obdAutoRunCounter, prefilledObd]);

  // --- Tab 3: Tech Passport OCR & VIN Scanner ---
  const passportInputRef = useRef<HTMLInputElement | null>(null);
  const [vinInput, setVinInput] = useState<string>('JTDKN3DU5A0123456');
  const [passportPreviewUrl, setPassportPreviewUrl] = useState<string | null>(
    null
  );
  const [isScanningVin, setIsScanningVin] = useState(false);
  const [vinResult, setVinResult] = useState<VinDecodeResult>(
    SAMPLE_VIN_PROFILES[0]
  );

  const runVinDecode = (customVin?: string) => {
    const target = (customVin ?? vinInput).trim();
    if (target.length < 5) {
      showToast('გთხოვთ შეიყვანოთ მინიმუმ 5 სიმბოლო ან აირჩიოთ ნიმუში');
      return;
    }
    setVinInput(target.toUpperCase());
    setIsScanningVin(true);
    setTimeout(() => {
      setVinResult(decodeVinString(target));
      setIsScanningVin(false);
    }, 800);
  };

  const handlePassportUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('ატვირთეთ ტექპასპორტის ფოტო (JPG/PNG)');
      return;
    }
    if (passportPreviewUrl) {
      URL.revokeObjectURL(passportPreviewUrl);
    }
    setPassportPreviewUrl(URL.createObjectURL(file));
    setIsScanningVin(true);
    const lower = file.name.toLowerCase();
    const matchedProfile =
      SAMPLE_VIN_PROFILES.find((p) =>
        lower.includes(p.makeModel.split(' ')[0].toLowerCase())
      ) ?? SAMPLE_VIN_PROFILES[Math.floor(Math.random() * SAMPLE_VIN_PROFILES.length)];

    setTimeout(() => {
      setVinInput(matchedProfile.vin);
      setVinResult(matchedProfile);
      setIsScanningVin(false);
      showToast(`OCR სკანირება დასრულდა: ${matchedProfile.makeModel}`);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="bg-[#0B132B] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#3A86FF] uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Vexel Vision & OBD AI Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              AI ავტოდიაგნოსტიკის ცენტრი
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              ამოიცანი პანელის ნიშანი ფოტოთი, გაშიფრე Check Engine კოდი ან შეამოწმე ტექპასპორტი / VIN
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs bg-[#1C2541] px-4 py-2.5 rounded-2xl border border-slate-700 self-start">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>100% ავტონომიური ქართული AI ბაზა</span>
          </div>
        </div>

        {/* 3 Tabs */}
        <div className="mt-6 grid sm:grid-cols-3 gap-2.5">
          <button
            onClick={() => setAiSubTab('dashboard-photo')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              aiSubTab === 'dashboard-photo'
                ? 'bg-[#3A86FF] text-white shadow-lg shadow-[#3A86FF]/30'
                : 'bg-[#1C2541] text-slate-300 hover:text-white'
            }`}
          >
            <Camera className="w-4 h-4 shrink-0" />
            <span>დაშბორდის ინდიკატორის ამოცნობა ფოტოთი</span>
          </button>

          <button
            onClick={() => setAiSubTab('obd-decoder')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              aiSubTab === 'obd-decoder'
                ? 'bg-[#3A86FF] text-white shadow-lg shadow-[#3A86FF]/30'
                : 'bg-[#1C2541] text-slate-300 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4 shrink-0" />
            <span>Check Engine კოდის გაშიფვრა და სერვისის შერჩევა</span>
          </button>

          <button
            onClick={() => setAiSubTab('vin-scanner')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              aiSubTab === 'vin-scanner'
                ? 'bg-[#3A86FF] text-white shadow-lg shadow-[#3A86FF]/30'
                : 'bg-[#1C2541] text-slate-300 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>ტექპასპორტის / VIN სკანერი</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Dashboard Photo Scanner */}
      {aiSubTab === 'dashboard-photo' && (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Upload & Quick Symbols */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#0B132B] flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#3A86FF]" />
                <span>ატვირთე მაჩვენებელთა დაფის ფოტო</span>
              </h2>

              {/* Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) processUploadedImage(file);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`relative rounded-2xl border-2 border-dashed p-5 text-center transition-all cursor-pointer overflow-hidden ${
                  isDragging
                    ? 'border-[#3A86FF] bg-blue-50'
                    : 'border-slate-300 hover:border-[#3A86FF] bg-slate-50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) processUploadedImage(file);
                    e.target.value = '';
                  }}
                />

                {uploadedPreviewUrl ? (
                  <div className="relative rounded-xl overflow-hidden bg-[#0B132B]">
                    <img
                      src={uploadedPreviewUrl}
                      alt="ატვირთული დაშბორდი"
                      className="w-full max-h-60 object-contain mx-auto"
                    />
                    {isScanningPhoto && (
                      <div className="absolute inset-0 bg-[#0B132B]/55 flex flex-col items-center justify-center">
                        <div className="absolute left-0 right-0 h-1 bg-[#3A86FF] shadow-[0_0_20px_#3A86FF] animate-scan-beam" />
                        <span className="px-4 py-1.5 rounded-full bg-[#0B132B]/90 text-white text-xs font-bold border border-[#3A86FF]">
                          AI Computer Vision სკანირება (1.2 წმ)...
                        </span>
                      </div>
                    )}
                    {!isScanningPhoto && activeSymbol && (
                      <div className="absolute bottom-2 left-2 right-2 bg-[#0B132B]/90 backdrop-blur-sm text-white px-3 py-2 rounded-xl flex items-center justify-between text-xs border border-white/15">
                        <span className="truncate font-semibold">
                          ფაილი: {uploadedFileName} → ამოცნობილია: {activeSymbol.titleKa.split('(')[0]}
                        </span>
                        <span className="text-[#10B981] font-bold shrink-0 ml-2">
                          96.4% სიზუსტე
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-6 space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-[#3A86FF]/10 text-[#3A86FF] flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-[#0B132B]">
                      ჩააგდეთ ფოტო აქ ან დააჭირეთ ასატვირთად
                    </p>
                    <p className="text-xs text-slate-500">
                      მხარდაჭერილია JPG, PNG, WEBP — ფოტოზე სიმბოლოს დაზუსტება შესაძლებელია ქვემოდანაც
                    </p>
                  </div>
                )}
              </div>

              {/* Manual/Overlay Symbol Selector when photo uploaded OR Quick Test Buttons */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">
                    {uploadedPreviewUrl
                      ? 'ფოტოზე ნანახი ინდიკატორის დაზუსტება / გადართვა:'
                      : 'ან დატესტეთ სწრაფი სიმბოლოებით:'}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DASHBOARD_SYMBOLS.map((sym) => {
                    const selected = detectedSymbolId === sym.id;
                    return (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => handleQuickSymbolTest(sym.id)}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#0B132B] text-white border-[#3A86FF] shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className="shrink-0"
                          style={{ color: sym.colorHex }}
                        >
                          <DashboardSymbolIcon symbolId={sym.id} size={22} />
                        </span>
                        <span className="leading-tight line-clamp-2">
                          {sym.titleKa.split('(')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic Result Card */}
          <div className="lg:col-span-6">
            {isScanningPhoto ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-10 h-full flex flex-col items-center justify-center text-center space-y-4">
                <ScanLine className="w-12 h-12 text-[#3A86FF] animate-pulse" />
                <h3 className="text-lg font-bold text-[#0B132B]">
                  მიმდინარეობს დაშბორდის ინდიკატორის ანალიზი...
                </h3>
                <p className="text-sm text-slate-500">
                  Vexel Vision ადარებს სიმბოლოს ფორმას, ფერსა და უსაფრთხოების პროტოკოლს
                </p>
              </div>
            ) : activeSymbol ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-14 h-14 rounded-2xl bg-[#0B132B] flex items-center justify-center shrink-0 shadow-inner"
                        style={{ color: activeSymbol.colorHex }}
                      >
                        <DashboardSymbolIcon
                          symbolId={activeSymbol.id}
                          size={34}
                        />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-500">
                          {activeSymbol.categoryKa}
                        </span>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#0B132B]">
                          {activeSymbol.titleKa}
                        </h3>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold border ${
                        SEVERITY_BADGE[activeSymbol.severity]
                      }`}
                    >
                      საფრთხე: {activeSymbol.severity}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="text-xs font-bold text-[#1C2541] flex items-center gap-1.5">
                      <Info className="w-4 h-4 text-[#3A86FF]" />
                      <span>დეტალური განმარტება</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activeSymbol.explanationKa}
                    </p>
                  </div>

                  <div
                    className={`p-4 rounded-2xl border space-y-1.5 ${
                      activeSymbol.canDrive
                        ? 'bg-amber-50 border-amber-200'
                        : 'bg-rose-50 border-rose-200'
                    }`}
                  >
                    <div
                      className={`text-xs font-bold flex items-center gap-1.5 ${
                        activeSymbol.canDrive
                          ? 'text-amber-800'
                          : 'text-rose-800'
                      }`}
                    >
                      {activeSymbol.canDrive ? (
                        <AlertTriangle className="w-4 h-4" />
                      ) : (
                        <ShieldAlert className="w-4 h-4" />
                      )}
                      <span>
                        უსაფრთხოების რეკომენდაცია:{' '}
                        {activeSymbol.canDrive
                          ? 'გადაადგილება დასაშვებია სიფრთხილით'
                          : 'შეაჩერეთ მოძრაობა დაუყოვნებლივ!'}
                      </span>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        activeSymbol.canDrive
                          ? 'text-amber-900'
                          : 'text-rose-900'
                      }`}
                    >
                      {activeSymbol.drivingRuleKa}
                    </p>
                  </div>
                </div>

                {/* Matched Service CTA */}
                {(() => {
                  const matchedSvc = getServiceById(
                    activeSymbol.matchedServiceId
                  );
                  return (
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs text-slate-500 font-medium">
                          რეკომენდებული Vexel სერვისი:
                        </div>
                        <div className="text-sm font-bold text-[#0B132B]">
                          {matchedSvc.title} —{' '}
                          <span className="text-[#3A86FF]">
                            {matchedSvc.basePrice} ₾
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          addServiceToCart(
                            matchedSvc,
                            {},
                            undefined,
                            undefined,
                            `დაშბორდის ინდიკატორი: ${activeSymbol.titleKa}`
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#3A86FF] hover:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-[#3A86FF]/20 transition-all cursor-pointer shrink-0"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>შესაბამისი სერვისის კალათაში დამატება</span>
                      </button>
                    </div>
                  );
                })()}
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* TAB 2: OBD-II & Symptom Decoder */}
      {aiSubTab === 'obd-decoder' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#0B132B]">
                OBD-II კოდის ან სიმპტომის შეყვანა
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                ჩაწერეთ ნებისმიერი კოდი (მაგ. P0420, P0300, C0035) ან აღწერეთ პრობლემა ქართულად
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runObdAnalysis();
              }}
              className="space-y-3"
            >
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={obdInput}
                  onChange={(e) => setObdInput(e.target.value)}
                  placeholder="მაგ: P0420 ან ძრავი ძიგძიგებს..."
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-300 focus:border-[#3A86FF] focus:ring-2 focus:ring-[#3A86FF]/20 outline-none text-sm font-semibold text-[#0B132B]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-[#0B132B] hover:bg-[#3A86FF] text-white font-bold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Cpu className="w-4 h-4" />
                <span>AI გაშიფვრა და სერვისის შერჩევა</span>
              </button>
            </form>

            {/* Quick OBD Codes */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600">
                ხშირი OBD-II კოდები:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'P0420',
                  'P0300',
                  'P0171',
                  'P0442',
                  'P0128',
                  'P0700',
                  'C0035',
                  'U0100',
                ].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => runObdAnalysis(code)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      obdInput.toUpperCase() === code
                        ? 'bg-[#3A86FF] text-white border-[#3A86FF]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#3A86FF]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Georgian Symptoms */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600">
                სიმპტომით ძებნა ქართულად:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'ძრავი ძიგძიგებს',
                  'არ იქოქება',
                  'ბევრს წვავს',
                  'მუხრუჭი ჭრიალებს',
                  'ძრავი ცხელდება',
                ].map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => runObdAnalysis(sym)}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                  >
                    {sym}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {isAnalyzingObd ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-10 h-full flex flex-col items-center justify-center text-center space-y-3">
                <Cpu className="w-10 h-10 text-[#3A86FF] animate-spin" />
                <div className="text-base font-bold text-[#0B132B]">
                  მიმდინარეობს OBD-II და ქართული სიმპტომების ანალიზი...
                </div>
              </div>
            ) : obdResult ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#0B132B] text-white text-xs font-extrabold tracking-wider">
                        {obdResult.code}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {obdResult.systemKa}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0B132B]">
                      {obdResult.titleKa}
                    </h3>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      SEVERITY_BADGE[obdResult.severity]
                    }`}
                  >
                    რისკი: {obdResult.severity}
                  </span>
                </div>

                {/* Possible Causes */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="text-xs font-bold text-[#1C2541]">
                    სავარაუდო გამომწვევი მიზეზები:
                  </div>
                  <ul className="space-y-2">
                    {obdResult.causesKa.map((cause, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#3A86FF] shrink-0 mt-0.5" />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Risk Assessment */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                    <div className="text-xs font-bold text-amber-900 mb-1">
                      რისკის შეფასება
                    </div>
                    <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                      {obdResult.riskAssessmentKa}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                    <div className="text-xs font-bold text-emerald-900 mb-1">
                      მართვის რეკომენდაცია
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-900/90 leading-relaxed">
                      {obdResult.canDriveKa}
                    </p>
                  </div>
                </div>

                {/* Recommended Vexel Service */}
                {(() => {
                  const svc = getServiceById(obdResult.matchedServiceId);
                  return (
                    <div className="p-4 rounded-2xl bg-[#0B132B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-[11px] text-[#3A86FF] font-bold uppercase tracking-wider">
                          რეკომენდებული Vexel სერვისი
                        </div>
                        <div className="text-base font-bold mt-0.5">
                          {svc.title}
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          ფორმატი: {svc.modeTag} • {svc.etaText}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <div className="text-xl font-extrabold text-[#10B981]">
                            {obdResult.recommendedPriceGel} ₾
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            addServiceToCart(
                              svc,
                              {},
                              obdResult.recommendedPriceGel,
                              undefined,
                              `OBD/AI დიაგნოზი: ${obdResult.code}`
                            )
                          }
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3A86FF] hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>დაამატე კალათაში</span>
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* TAB 3: Tech Passport OCR & VIN Scanner */}
      {aiSubTab === 'vin-scanner' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#0B132B]">
                ტექპასპორტის OCR ან 17-ნიშნა VIN
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                ატვირთეთ ტექპასპორტის ფოტო ან ჩაწერეთ VIN ზეთისა და ფილტრების ზუსტი შერჩევისთვის
              </p>
            </div>

            {/* Passport Upload */}
            <div
              onClick={() => passportInputRef.current?.click()}
              className="rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#3A86FF] bg-slate-50 p-4 text-center cursor-pointer transition-colors relative overflow-hidden"
            >
              <input
                ref={passportInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handlePassportUpload(file);
                  e.target.value = '';
                }}
              />
              {passportPreviewUrl ? (
                <div className="relative">
                  <img
                    src={passportPreviewUrl}
                    alt="ტექპასპორტი"
                    className="max-h-36 mx-auto rounded-xl object-contain"
                  />
                  {isScanningVin && (
                    <div className="absolute inset-0 bg-[#0B132B]/60 flex items-center justify-center rounded-xl">
                      <div className="absolute left-0 right-0 h-1 bg-[#10B981] animate-scan-beam" />
                      <span className="text-xs font-bold text-white px-3 py-1 rounded-full bg-[#0B132B]">
                        OCR ტექსტის ამოცნობა...
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-3 space-y-1">
                  <Upload className="w-6 h-6 text-[#3A86FF] mx-auto" />
                  <div className="text-xs font-bold text-[#0B132B]">
                    ატვირთეთ ტექპასპორტის ფოტო (OCR სკანირება)
                  </div>
                </div>
              )}
            </div>

            {/* VIN Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runVinDecode();
              }}
              className="space-y-3"
            >
              <label className="block text-xs font-bold text-slate-700">
                17-ნიშნა VIN კოდი
              </label>
              <input
                type="text"
                maxLength={17}
                value={vinInput}
                onChange={(e) => setVinInput(e.target.value.toUpperCase())}
                placeholder="მაგ: JTDKN3DU5A0123456"
                className="w-full px-4 py-3 rounded-2xl border border-slate-300 focus:border-[#3A86FF] outline-none text-sm font-mono font-bold tracking-wider uppercase"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-[#0B132B] hover:bg-[#3A86FF] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                VIN გაშიფვრა და ზეთის შერჩევა
              </button>
            </form>

            {/* Quick Sample VINs */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600">
                სწრაფი ნიმუშები:
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_VIN_PROFILES.map((profile) => (
                  <button
                    key={profile.vin}
                    type="button"
                    onClick={() => runVinDecode(profile.vin)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                      vinResult.vin === profile.vin
                        ? 'bg-[#3A86FF]/10 border-[#3A86FF] text-[#0B132B]'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold">{profile.sampleLabel}</div>
                    <div className="text-[10px] font-mono text-slate-500 truncate">
                      {profile.vin}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {isScanningVin ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-10 h-full flex flex-col items-center justify-center text-center space-y-3">
                <ScanLine className="w-10 h-10 text-[#10B981] animate-pulse" />
                <div className="text-base font-bold text-[#0B132B]">
                  მიმდინარეობს VIN / ტექპასპორტის დეკოდირება...
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#1C2541] text-[#3A86FF] flex items-center justify-center">
                      <Car className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-slate-500">
                        VIN: {vinResult.vin}
                      </div>
                      <h3 className="text-xl font-extrabold text-[#0B132B]">
                        {vinResult.makeModel} ({vinResult.year})
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    {vinResult.fuelType}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500 font-semibold">
                      ძრავის მოდიფიკაცია
                    </div>
                    <div className="text-sm font-bold text-[#0B132B] mt-1">
                      {vinResult.engine}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                    <div className="text-xs text-blue-700 font-semibold">
                      რეკომენდებული ზეთის სიბლანტე & მოცულობა
                    </div>
                    <div className="text-base font-extrabold text-[#0B132B] mt-1">
                      {vinResult.recommendedOilViscosity} •{' '}
                      {vinResult.oilCapacityLiters}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="text-xs font-bold text-[#1C2541]">
                    შერჩეული ფილტრების კომპლექტი:
                  </div>
                  <p className="text-sm text-slate-700">
                    {vinResult.filterKitKa}
                  </p>
                  <div className="text-xs text-slate-500 pt-1">
                    რეკომენდებული შეცვლის ინტერვალი: ყოველ{' '}
                    <span className="font-bold text-[#0B132B]">
                      {vinResult.intervalKm.toLocaleString()} კმ
                    </span>
                    -ზე
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => {
                      const oilSvc = getServiceById('oil-filter-package');
                      setPreferredPlateOrVin(vinResult.vin);
                      addServiceToCart(
                        oilSvc,
                        {
                          viscosity: vinResult.recommendedOilViscosity,
                          format: 'onsite',
                        },
                        vinResult.oilPackagePriceGel,
                        undefined,
                        `${vinResult.makeModel} (${vinResult.vin})`
                      );
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#3A86FF] hover:bg-blue-600 text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>
                      პაკეტის კალათაში დამატება ({vinResult.oilPackagePriceGel} ₾)
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      addOilRecord({
                        plateNumber: 'NEW-001-GE',
                        vin: vinResult.vin,
                        makeModel: `${vinResult.makeModel} ${vinResult.year}`,
                        lastChangeDate: new Date().toISOString().slice(0, 10),
                        mileageAtChange: 110000,
                        currentMileage: 110000,
                        oilBrand: `Motul / OEM ${vinResult.recommendedOilViscosity}`,
                        viscosity: vinResult.recommendedOilViscosity,
                        filtersReplaced: { oil: true, air: true, cabin: true },
                        intervalKm: vinResult.intervalKm,
                      });
                      setActivePage('oil-tracker');
                      showToast(
                        `${vinResult.makeModel} დაემატა ზეთის აღრიცხვაში`
                      );
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B132B] hover:bg-[#1C2541] text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Droplets className="w-4 h-4 text-[#10B981]" />
                    <span>ზეთის აღრიცხვაში შენახვა</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
