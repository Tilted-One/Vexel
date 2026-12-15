import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  MapPin,
  ShieldCheck,
  CreditCard,
  Smartphone,
  FileText,
  CheckCircle2,
  Lock,
  Fingerprint,
  Building2,
} from 'lucide-react';
import { useVexel } from '../context/VexelContext';
import { TBILISI_DISTRICTS } from '../data/tbilisiDistricts';
import { PaymentMethod } from '../types/vexel';
import {
  BogBadgeSvg,
  TbcBadgeSvg,
  AppleGooglePaySvg,
  B2BInvoiceSvg,
} from './GeorgianPaymentBadges';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartTotalGel,
    preferredPlateOrVin,
    placeOrder,
    showToast,
  } = useVexel();

  const [customerName, setCustomerName] = useState('გიორგი ბერიძე');
  const [phone, setPhone] = useState('+995 599 42 18 90');
  const [plateOrVin, setPlateOrVin] = useState(preferredPlateOrVin || 'VV-777-XX');
  const [serviceFormat, setServiceFormat] = useState<
    'ადგილზე მოსვლა' | 'მანქანის გადაყვანა სერვისში'
  >('ადგილზე მოსვლა');
  const [districtId, setDistrictId] = useState('saburtalo');
  const [address, setAddress] = useState('ალ. ყაზბეგის გამზ. #24ბ');
  const [preferredDate, setPreferredDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [preferredTime, setPreferredTime] = useState('18:30');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bog');
  const [formError, setFormError] = useState('');

  // Simulated Payment Gateway States
  const [gatewayModal, setGatewayModal] = useState<PaymentMethod | null>(null);

  // BOG Pay state
  const [bogCardNum, setBogCardNum] = useState('');
  const [bogExpiry, setBogExpiry] = useState('');
  const [bogCvv, setBogCvv] = useState('');
  const [bogStep, setBogStep] = useState<'card' | '3ds'>('card');
  const [bogSmsCode, setBogSmsCode] = useState('');

  // TBC state
  const [tbcMode, setTbcMode] = useState<'card' | 'installment'>('card');
  const [tbcMonths, setTbcMonths] = useState(6);

  // B2B state
  const [b2bCompanyName, setB2bCompanyName] = useState('შპს ავტო ფლიტი ჯორჯია');
  const [b2bTaxId, setB2bTaxId] = useState('405192837');
  const [b2bInvoiceNum, setB2bInvoiceNum] = useState(() =>
    Math.floor(1000 + Math.random() * 8999)
  );

  // Biometric processing state
  const [isProcessingPay, setIsProcessingPay] = useState(false);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isCheckoutOpen && !wasOpenRef.current) {
      setFormError('');
      setGatewayModal(null);
      setIsProcessingPay(false);
      setB2bInvoiceNum(Math.floor(1000 + Math.random() * 8999));
      if (preferredPlateOrVin) {
        setPlateOrVin(preferredPlateOrVin);
      }
      const needsTow = cart.some((i) => i.modeTag === 'სერვისში გადაყვანა');
      setServiceFormat(
        needsTow ? 'მანქანის გადაყვანა სერვისში' : 'ადგილზე მოსვლა'
      );
    }
    wasOpenRef.current = isCheckoutOpen;
  }, [isCheckoutOpen, preferredPlateOrVin, cart]);

  if (!isCheckoutOpen) return null;

  const selectedDistrict =
    TBILISI_DISTRICTS.find((d) => d.id === districtId) ?? TBILISI_DISTRICTS[0];

  const validateCheckoutForm = (): boolean => {
    if (!customerName.trim() || customerName.trim().length < 3) {
      setFormError('გთხოვთ შეიყვანოთ სახელი და გვარი');
      return false;
    }
    const cleanPhone = phone.replace(/[\s()-]+/g, '');
    if (!/^(?:\+995|995)?5\d{8}$/.test(cleanPhone)) {
      setFormError('გთხოვთ შეიყვანოთ ვალიდური ქართული ნომერი (+995 5XX XX XX XX)');
      return false;
    }
    if (!plateOrVin.trim() || plateOrVin.trim().length < 4) {
      setFormError('გთხოვთ მიუთითოთ ავტომობილის ნომერი ან VIN კოდი');
      return false;
    }
    if (!address.trim() || address.trim().length < 4) {
      setFormError('გთხოვთ შეიყვანოთ ზუსტი მისამართი თბილისში');
      return false;
    }
    setFormError('');
    return true;
  };

  const handleOpenGateway = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCheckoutForm()) return;
    setBogStep('card');
    setBogSmsCode('');
    setGatewayModal(paymentMethod);
  };

  const finalizeOrder = (method: PaymentMethod, labelKa: string) => {
    setIsProcessingPay(true);
    setTimeout(() => {
      setIsProcessingPay(false);
      setGatewayModal(null);
      placeOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        plateOrVin: plateOrVin.trim(),
        serviceFormat,
        district: selectedDistrict.nameKa,
        address: address.trim(),
        preferredDate,
        preferredTime,
        paymentMethod: method,
        paymentLabelKa: labelKa,
        b2bCompanyName: method === 'b2b' ? b2bCompanyName : undefined,
        b2bTaxId: method === 'b2b' ? b2bTaxId : undefined,
      });
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#0B132B] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold">
              შეკვეთის გაფორმება და გადახდა
            </h2>
            <p className="text-xs text-slate-300">
              {cart.length} პოზიცია • საბოლოო თანხა: {cartTotalGel} ₾
            </p>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-1.5 rounded-xl hover:bg-[#1C2541] text-slate-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleOpenGateway} className="p-6 space-y-6">
          {formError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
              {formError}
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left Form */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    სახელი და გვარი *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#3A86FF] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ტელეფონი (+995 5XX XX XX XX) *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-[#3A86FF] outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ავტომობილის ნომერი ან VIN *
                  </label>
                  <input
                    type="text"
                    value={plateOrVin}
                    onChange={(e) =>
                      setPlateOrVin(e.target.value.toUpperCase())
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono font-bold uppercase focus:border-[#3A86FF] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    სერვისის ფორმატი
                  </label>
                  <select
                    value={serviceFormat}
                    onChange={(e) =>
                      setServiceFormat(
                        e.target.value as typeof serviceFormat
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white outline-none"
                  >
                    <option value="ადგილზე მოსვლა">ადგილზე მოსვლა</option>
                    <option value="მანქანის გადაყვანა სერვისში">
                      მანქანის გადაყვანა სერვისში
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    თბილისის უბანი
                  </label>
                  <select
                    value={districtId}
                    onChange={(e) => setDistrictId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white outline-none"
                  >
                    {TBILISI_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.nameKa} (~{d.etaMinutes} წთ)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ზუსტი მისამართი *
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="ქუჩა, კორპუსი / ლოკაცია"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#3A86FF] outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    სასურველი თარიღი
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    სასურველი დრო
                  </label>
                  <input
                    type="time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Right Interactive Tbilisi District Pin Preview */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#3A86FF]" />
                  თბილისის ლოკაციის პრევიუ
                </span>
                <span className="text-[#10B981]">
                  ETA: ~{selectedDistrict.etaMinutes} წუთი
                </span>
              </div>

              <div className="relative h-56 rounded-2xl bg-[#0B132B] border border-slate-800 overflow-hidden p-3">
                {/* Stylized Mtkvari River & Tbilisi Grid SVG */}
                <svg
                  viewBox="0 0 300 200"
                  className="absolute inset-0 w-full h-full opacity-45"
                  fill="none"
                >
                  <path
                    d="M0 40H300M0 85H300M0 135H300M60 0V200M135 0V200M215 0V200"
                    stroke="#334155"
                    strokeWidth="1"
                  />
                  <path
                    d="M70 0C95 45 120 75 155 110C185 140 225 165 270 200"
                    stroke="#3A86FF"
                    strokeWidth="6"
                    strokeOpacity="0.45"
                  />
                </svg>

                {/* Interactive District Pins */}
                {TBILISI_DISTRICTS.map((d) => {
                  const active = d.id === districtId;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDistrictId(d.id)}
                      style={{
                        left: `${d.xPercent}%`,
                        top: `${d.yPercent}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all cursor-pointer ${
                        active ? 'z-20 scale-110' : 'z-10 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <span
                        className={`block w-3.5 h-3.5 rounded-full border-2 border-white shadow ${
                          active ? 'bg-[#FF9F1C]' : 'bg-[#3A86FF]'
                        }`}
                      />
                      {active && (
                        <span className="mt-1 block px-2 py-0.5 rounded-md bg-white text-[#0B132B] text-[10px] font-extrabold whitespace-nowrap shadow">
                          {d.nameKa}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                არჩეული ზონა: <strong className="text-[#0B132B]">{selectedDistrict.nameKa}</strong> — {address || 'მიუთითეთ მისამართი'}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="text-sm font-extrabold text-[#0B132B]">
              აირჩიეთ გადახდის მეთოდი (სიმულაცია)
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  id: 'bog' as PaymentMethod,
                  title: 'საქართველოს ბანკი',
                  sub: 'BOG Pay / Visa / MC',
                  badge: <BogBadgeSvg />,
                },
                {
                  id: 'tbc' as PaymentMethod,
                  title: 'თიბისი ბანკი',
                  sub: 'TBC Pay / განვადება',
                  badge: <TbcBadgeSvg />,
                },
                {
                  id: 'apple-google' as PaymentMethod,
                  title: 'Apple / Google Pay',
                  sub: 'Face ID / Touch ID',
                  badge: <AppleGooglePaySvg />,
                },
                {
                  id: 'b2b' as PaymentMethod,
                  title: 'B2B ინვოისი',
                  sub: 'კორპორატიული გადარიცხვა',
                  badge: <B2BInvoiceSvg />,
                },
              ].map((m) => {
                const active = paymentMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                      active
                        ? 'border-[#3A86FF] bg-blue-50/70 ring-2 ring-[#3A86FF]/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="shrink-0">{m.badge}</div>
                    <div>
                      <div className="text-xs font-extrabold text-[#0B132B]">
                        {m.title}
                      </div>
                      <div className="text-[11px] text-slate-500">{m.sub}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>დაცული 3D Secure ტრანზაქცია • დაგერიცხებათ 5% ბონუსი</span>
            </div>

            <button
              type="submit"
              className="px-7 py-3.5 rounded-2xl bg-[#3A86FF] hover:bg-blue-600 text-white font-extrabold text-sm shadow-lg shadow-[#3A86FF]/25 cursor-pointer"
            >
              გადახდაზე გადასვლა ({cartTotalGel} ₾)
            </button>
          </div>
        </form>
      </div>

      {/* Simulated Payment Gateways Modals */}
      {gatewayModal === 'bog' && (
        <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="bg-[#FF6B00] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CreditCard className="w-5 h-5" />
                <span className="font-extrabold">Bank of Georgia — BOG Pay</span>
              </div>
              <button
                onClick={() => setGatewayModal(null)}
                className="p-1 rounded-lg hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-orange-50 border border-orange-200 text-sm">
                <span className="text-slate-700">გადასახდელი თანხა:</span>
                <span className="font-extrabold text-[#0B132B] text-lg">
                  {cartTotalGel} ₾
                </span>
              </div>

              {bogStep === 'card' ? (
                <div className="space-y-3">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setBogCardNum('4169 7300 1234 5678');
                        setBogExpiry('09/29');
                        setBogCvv('742');
                      }}
                      className="text-xs font-bold text-[#FF6B00] hover:underline cursor-pointer"
                    >
                      ბარათის ავტო-შევსება (ტესტ-ბარათი)
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      ბარათის ნომერი
                    </label>
                    <input
                      type="text"
                      value={bogCardNum}
                      onChange={(e) => setBogCardNum(e.target.value)}
                      placeholder="4169 73XX XXXX XXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        ვადა (MM/YY)
                      </label>
                      <input
                        type="text"
                        value={bogExpiry}
                        onChange={(e) => setBogExpiry(e.target.value)}
                        placeholder="09/29"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        CVV / CVC
                      </label>
                      <input
                        type="password"
                        maxLength={3}
                        value={bogCvv}
                        onChange={(e) => setBogCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (bogCardNum.trim().length < 8) {
                        showToast('გთხოვთ შეავსოთ ბარათის მონაცემები ან გამოიყენოთ ავტო-შევსება');
                        return;
                      }
                      setBogStep('3ds');
                    }}
                    className="w-full py-3 rounded-xl bg-[#FF6B00] hover:bg-orange-600 text-white font-extrabold text-sm cursor-pointer"
                  >
                    გაგრძელება (3D Secure)
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#FF6B00]" />
                      <span>3D Secure SMS დადასტურება</span>
                    </div>
                    <p>
                      ნომერზე {phone} გამოგზავნილია ერთჯერადი 4-ნიშნა კოდი
                      (სადემონსტრაციოდ ჩაწერეთ ნებისმიერი 4 ციფრი, მაგ: 1234).
                    </p>
                  </div>
                  <input
                    type="text"
                    maxLength={4}
                    value={bogSmsCode}
                    onChange={(e) => setBogSmsCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="1234"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-center font-mono text-xl font-extrabold tracking-[0.5em]"
                  />
                  <button
                    type="button"
                    disabled={isProcessingPay}
                    onClick={() => {
                      if (bogSmsCode.length < 4) {
                        showToast('შეიყვანეთ 4-ნიშნა SMS კოდი');
                        return;
                      }
                      finalizeOrder('bog', 'საქართველოს ბანკი (BOG Pay)');
                    }}
                    className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-extrabold text-sm cursor-pointer"
                  >
                    {isProcessingPay ? 'მუშავდება...' : 'გადახდის დადასტურება'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {gatewayModal === 'tbc' && (
        <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="bg-[#00AEEF] text-white px-6 py-4 flex items-center justify-between">
              <span className="font-extrabold">TBC Pay • ონლაინ გადახდა</span>
              <button
                onClick={() => setGatewayModal(null)}
                className="p-1 rounded-lg hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTbcMode('card')}
                  className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    tbcMode === 'card'
                      ? 'bg-[#00AEEF]/10 border-[#00AEEF] text-[#0B132B]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  TBC ბარათით გადახდა
                </button>
                <button
                  type="button"
                  onClick={() => setTbcMode('installment')}
                  className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    tbcMode === 'installment'
                      ? 'bg-[#00AEEF]/10 border-[#00AEEF] text-[#0B132B]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  TBC 0% განვადება
                </button>
              </div>

              {tbcMode === 'installment' ? (
                <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 space-y-3">
                  <div className="text-xs font-bold text-sky-900">
                    აირჩიეთ განვადების ვადა (0% საკომისიო):
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[3, 6, 12].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTbcMonths(m)}
                        className={`py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                          tbcMonths === m
                            ? 'bg-[#00AEEF] text-white border-[#00AEEF]'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {m} თვე
                      </button>
                    ))}
                  </div>
                  <div className="text-sm font-extrabold text-[#0B132B]">
                    თვიური შენატანი: ~{Math.round(cartTotalGel / tbcMonths)} ₾ / თვეში
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                  <div className="font-bold text-[#0B132B]">
                    TBC Smart Pay სწრაფი ავტორიზაცია
                  </div>
                  <div>თანხა: {cartTotalGel} ₾ • საკომისიო: 0 ₾</div>
                </div>
              )}

              <button
                type="button"
                disabled={isProcessingPay}
                onClick={() =>
                  finalizeOrder(
                    'tbc',
                    tbcMode === 'installment'
                      ? `თიბისი 0% განვადება (${tbcMonths} თვე)`
                      : 'თიბისი ბანკი (TBC Pay)'
                  )
                }
                className="w-full py-3 rounded-xl bg-[#00AEEF] hover:bg-sky-600 text-white font-extrabold text-sm cursor-pointer"
              >
                {isProcessingPay
                  ? 'დასტურდება...'
                  : tbcMode === 'installment'
                  ? 'განვადების დადასტურება'
                  : `გადახდა (${cartTotalGel} ₾)`}
              </button>
            </div>
          </div>
        </div>
      )}

      {gatewayModal === 'apple-google' && (
        <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#0B132B] text-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-700 text-center space-y-5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">
                Apple Pay / Google Pay
              </span>
              <button
                onClick={() => setGatewayModal(null)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-20 h-20 rounded-full bg-[#3A86FF]/20 border-2 border-[#3A86FF] flex items-center justify-center mx-auto">
              <Fingerprint className="w-10 h-10 text-[#3A86FF]" />
            </div>
            <div>
              <div className="text-sm text-slate-300">Vexel Automotive GE</div>
              <div className="text-3xl font-extrabold mt-1">{cartTotalGel} ₾</div>
            </div>
            <button
              type="button"
              disabled={isProcessingPay}
              onClick={() =>
                finalizeOrder('apple-google', 'Apple Pay / Google Pay')
              }
              className="w-full py-3.5 rounded-2xl bg-[#10B981] hover:bg-emerald-600 text-white font-extrabold text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <Smartphone className="w-4 h-4" />
              <span>
                {isProcessingPay
                  ? 'Face ID დადასტურება...'
                  : 'დადასტურება Face ID / Touch ID-ით'}
              </span>
            </button>
          </div>
        </div>
      )}

      {gatewayModal === 'b2b' && (
        <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="bg-[#1C2541] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#10B981]" />
                <span className="font-extrabold">B2B კორპორატიული ინვოისი</span>
              </div>
              <button
                onClick={() => setGatewayModal(null)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    კომპანიის დასახელება
                  </label>
                  <input
                    type="text"
                    value={b2bCompanyName}
                    onChange={(e) => setB2bCompanyName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    საიდენტიფიკაციო კოდი (ს/კ)
                  </label>
                  <input
                    type="text"
                    value={b2bTaxId}
                    onChange={(e) => setB2bTaxId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs font-bold"
                  />
                </div>
              </div>

              {/* Invoice Preview */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between font-extrabold text-[#0B132B] border-b border-slate-200 pb-2">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#3A86FF]" />
                    ინვოისი #INV-{b2bInvoiceNum}
                  </span>
                  <span>თარიღი: {preferredDate}</span>
                </div>
                <div className="text-slate-600">
                  გადამხდელი: <strong>{b2bCompanyName}</strong> (ს/კ: {b2bTaxId})
                </div>
                <div className="text-slate-600">
                  მიმღები: <strong>შპს ვექსელ ტექნოლოჯი (ს/კ 405998877)</strong>
                </div>
                <div className="flex justify-between font-extrabold text-sm text-[#0B132B] pt-2 border-t border-slate-200">
                  <span>სულ ჩასარიცხი (დღგ-ს ჩათვლით):</span>
                  <span>{cartTotalGel} ₾</span>
                </div>
              </div>

              <button
                type="button"
                disabled={isProcessingPay}
                onClick={() => {
                  if (!b2bTaxId.trim() || !b2bCompanyName.trim()) {
                    showToast('შეიყვანეთ კომპანიის დასახელება და ს/კ');
                    return;
                  }
                  finalizeOrder('b2b', 'B2B ინვოისი (უნაღდო ანგარიშსწორება)');
                }}
                className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-extrabold text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isProcessingPay
                    ? 'ინვოისი ფორმდება...'
                    : 'ინვოისის გენერაცია და შეკვეთის დადასტურება'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
