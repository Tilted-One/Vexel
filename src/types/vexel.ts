export type PageTab = 'home' | 'diagnostics' | 'services' | 'oil-tracker' | 'orders';

export type AiSubTab = 'dashboard-photo' | 'obd-decoder' | 'vin-scanner';

export type ServiceModeTag = 'ადგილზე მოსვლა' | 'სერვისში გადაყვანა' | 'ადგილზე / სერვისში';

export interface ServiceOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ServiceOptionGroup {
  key: string;
  label: string;
  options: ServiceOption[];
}

export interface ServiceCatalogItem {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  basePrice: number;
  isStartingPrice: boolean;
  modeTag: ServiceModeTag;
  defaultCheckoutFormat: 'ადგილზე მოსვლა' | 'მანქანის გადაყვანა სერვისში';
  etaText: string;
  highlights: string[];
  optionGroups: ServiceOptionGroup[];
}

export interface CartItem {
  id: string;
  serviceId: string;
  title: string;
  unitPrice: number;
  quantity: number;
  selectedOptions: Record<string, string>;
  modeTag: ServiceModeTag;
  discountPercent?: number;
  note?: string;
}

export type DashboardSymbolId =
  | 'check-engine'
  | 'oil-pressure'
  | 'battery'
  | 'abs'
  | 'brake'
  | 'coolant-temp'
  | 'tpms';

export type SeverityLevel = 'მაღალი' | 'საშუალო' | 'საინფორმაციო';

export interface DashboardSymbolInfo {
  id: DashboardSymbolId;
  titleKa: string;
  categoryKa: string;
  severity: SeverityLevel;
  canDrive: boolean;
  drivingRuleKa: string;
  explanationKa: string;
  matchedServiceId: string;
  matchedServiceTitleKa: string;
  colorHex: string;
  keywords: string[];
}

export interface ObdDiagnosisResult {
  code: string;
  titleKa: string;
  systemKa: string;
  severity: SeverityLevel;
  causesKa: string[];
  riskAssessmentKa: string;
  canDriveKa: string;
  matchedServiceId: string;
  matchedServiceTitleKa: string;
  recommendedPriceGel: number;
  isFallback?: boolean;
}

export interface VinDecodeResult {
  vin: string;
  makeModel: string;
  year: number;
  engine: string;
  fuelType: string;
  recommendedOilViscosity: OilViscosity;
  oilCapacityLiters: string;
  filterKitKa: string;
  oilPackagePriceGel: number;
  intervalKm: number;
  sampleLabel?: string;
}

export type OilViscosity = '0W-20' | '5W-30' | '5W-40' | '5W-20' | '0W-40' | '10W-40';

export interface VehicleOilRecord {
  id: string;
  plateNumber: string;
  vin: string;
  makeModel: string;
  lastChangeDate: string;
  mileageAtChange: number;
  currentMileage: number;
  oilBrand: string;
  viscosity: OilViscosity;
  filtersReplaced: {
    oil: boolean;
    air: boolean;
    cabin: boolean;
  };
  intervalKm: number;
}

export type PaymentMethod = 'bog' | 'tbc' | 'apple-google' | 'b2b';

export type OrderStatusStep = 1 | 2 | 3 | 4;

export interface OrderScenarioEvent {
  id: string;
  timestamp: string;
  titleKa: string;
  descriptionKa: string;
  type: 'tow' | 'refund' | 'weather' | 'info';
  amountDeltaGel?: number;
  bonusDeltaGel?: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  plateOrVin: string;
  serviceFormat: 'ადგილზე მოსვლა' | 'მანქანის გადაყვანა სერვისში';
  district: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  items: CartItem[];
  subtotalGel: number;
  discountGel: number;
  bonusUsedGel: number;
  totalPaidGel: number;
  bonusEarnedGel: number;
  paymentMethod: PaymentMethod;
  paymentLabelKa: string;
  statusStep: OrderStatusStep;
  technicianName: string;
  technicianPhone: string;
  technicianEta: string;
  hasOilPackage: boolean;
  oilSyncedToTracker?: boolean;
  scenarioEvents: OrderScenarioEvent[];
  b2bCompanyName?: string;
  b2bTaxId?: string;
}

export interface TbilisiDistrict {
  id: string;
  nameKa: string;
  etaMinutes: number;
  xPercent: number;
  yPercent: number;
}
