import { TbilisiDistrict } from '../types/vexel';

export const TBILISI_DISTRICTS: TbilisiDistrict[] = [
  { id: 'vake', nameKa: 'ვაკე', etaMinutes: 30, xPercent: 34, yPercent: 56 },
  { id: 'saburtalo', nameKa: 'საბურთალო', etaMinutes: 25, xPercent: 32, yPercent: 40 },
  { id: 'didube', nameKa: 'დიდუბე', etaMinutes: 25, xPercent: 44, yPercent: 30 },
  { id: 'gldani', nameKa: 'გლდანი', etaMinutes: 40, xPercent: 54, yPercent: 14 },
  { id: 'nadzaladevi', nameKa: 'ნაძალადევი', etaMinutes: 32, xPercent: 56, yPercent: 28 },
  { id: 'chugureti', nameKa: 'ჩუღურეთი', etaMinutes: 28, xPercent: 52, yPercent: 44 },
  { id: 'mtatsminda', nameKa: 'მთაწმინდა', etaMinutes: 30, xPercent: 46, yPercent: 60 },
  { id: 'krtsanisi', nameKa: 'კრწანისი', etaMinutes: 35, xPercent: 58, yPercent: 74 },
  { id: 'isani', nameKa: 'ისანი', etaMinutes: 35, xPercent: 68, yPercent: 62 },
  { id: 'samgori', nameKa: 'სამგორი / ვარკეთილი', etaMinutes: 40, xPercent: 80, yPercent: 58 },
];

export const PROMO_CODES: Record<string, { labelKa: string; type: 'percent' | 'fixed'; value: number }> = {
  FIRST15: { labelKa: 'პირველი შეკვეთა (-15%)', type: 'percent', value: 15 },
  VEXEL10: { labelKa: 'Vexel პარტნიორი (-10%)', type: 'percent', value: 10 },
  FRIEND20: { labelKa: 'მეგობრის პრომო (-20 ₾)', type: 'fixed', value: 20 },
};
