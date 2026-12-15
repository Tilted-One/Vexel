import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AiSubTab,
  CartItem,
  OrderRecord,
  OrderScenarioEvent,
  OrderStatusStep,
  PageTab,
  PaymentMethod,
  ServiceCatalogItem,
  VehicleOilRecord,
} from '../types/vexel';
import { PROMO_CODES } from '../data/tbilisiDistricts';

const STORAGE_KEYS = {
  CART: 'vexel_cart_v1',
  OIL: 'vexel_oil_records_v1',
  ORDERS: 'vexel_orders_v1',
  BONUS: 'vexel_bonus_points_v1',
};

const INITIAL_OIL_RECORDS: VehicleOilRecord[] = [
  {
    id: 'car-prius-1',
    plateNumber: 'VV-777-XX',
    vin: 'JTDKN3DU5A0123456',
    makeModel: 'Toyota Prius (Hybrid) 2015',
    lastChangeDate: '2026-08-18',
    mileageAtChange: 142000,
    currentMileage: 146200,
    oilBrand: 'Motul Hybrid 0W-20',
    viscosity: '0W-20',
    filtersReplaced: {
      oil: true,
      air: true,
      cabin: true,
    },
    intervalKm: 7000,
  },
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'VX-84910',
    createdAt: '2026-12-15 16:40',
    customerName: 'გიორგი ბერიძე',
    phone: '+995 599 12 34 56',
    plateOrVin: 'VV-777-XX',
    serviceFormat: 'ადგილზე მოსვლა',
    district: 'საბურთალო',
    address: 'ალ. ყაზბეგის გამზ. #24ბ',
    preferredDate: '2026-12-15',
    preferredTime: '18:00',
    items: [
      {
        id: 'mobile-diagnostics-standard',
        serviceId: 'mobile-diagnostics',
        title: 'კომპიუტერული დიაგნოსტიკა გამოძახებით',
        unitPrice: 60,
        quantity: 1,
        selectedOptions: { scope: 'სტანდარტული OBD-II + Live Data' },
        modeTag: 'ადგილზე მოსვლა',
      },
    ],
    subtotalGel: 60,
    discountGel: 0,
    bonusUsedGel: 0,
    totalPaidGel: 60,
    bonusEarnedGel: 3,
    paymentMethod: 'bog',
    paymentLabelKa: 'საქართველოს ბანკი (BOG Pay)',
    statusStep: 2,
    technicianName: 'ლევან კვარაცხელია',
    technicianPhone: '+995 577 45 90 12',
    technicianEta: '14 წუთში ადგილზე',
    hasOilPackage: false,
    scenarioEvents: [],
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface PlaceOrderPayload {
  customerName: string;
  phone: string;
  plateOrVin: string;
  serviceFormat: 'ადგილზე მოსვლა' | 'მანქანის გადაყვანა სერვისში';
  district: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  paymentMethod: PaymentMethod;
  paymentLabelKa: string;
  b2bCompanyName?: string;
  b2bTaxId?: string;
}

interface VexelContextValue {
  activePage: PageTab;
  setActivePage: (page: PageTab) => void;
  aiSubTab: AiSubTab;
  setAiSubTab: (tab: AiSubTab) => void;
  prefilledObd: string;
  setPrefilledObd: (code: string) => void;
  obdAutoRunCounter: number;

  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  appliedPromoCode: string;
  setAppliedPromoCode: (code: string) => void;
  useBonusInCart: boolean;
  setUseBonusInCart: (use: boolean) => void;

  cartSubtotal: number;
  cartDiscountGel: number;
  cartBonusUsedGel: number;
  cartTotalGel: number;
  cartItemCount: number;

  addServiceToCart: (
    service: ServiceCatalogItem,
    selectedOptions?: Record<string, string>,
    customUnitPrice?: number,
    discountPercent?: number,
    note?: string
  ) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;

  oilRecords: VehicleOilRecord[];
  selectedOilCarId: string;
  setSelectedOilCarId: (id: string) => void;
  preferredPlateOrVin: string;
  setPreferredPlateOrVin: (val: string) => void;
  addOilRecord: (record: Omit<VehicleOilRecord, 'id'>) => string;
  updateOilRecord: (record: VehicleOilRecord) => void;
  deleteOilRecord: (id: string) => void;
  updateVehicleMileage: (id: string, newMileage: number) => void;

  bonusPoints: number;
  orders: OrderRecord[];
  activeOrderId: string;
  setActiveOrderId: (id: string) => void;
  placeOrder: (payload: PlaceOrderPayload) => OrderRecord;
  advanceOrderStatus: (orderId: string) => void;
  triggerOrderScenario: (
    orderId: string,
    scenario: 'tow' | 'refund' | 'weather'
  ) => void;
  syncOrderOilToTracker: (orderId: string) => void;

  runScenarioPriusP0420: () => void;
  runScenarioOilDue: () => void;
  resetDemoData: () => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const VexelContext = createContext<VexelContextValue | undefined>(undefined);

export const VexelProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activePage, setActivePage] = useState<PageTab>('home');
  const [aiSubTab, setAiSubTab] = useState<AiSubTab>('dashboard-photo');
  const [prefilledObd, setPrefilledObd] = useState<string>('');
  const [obdAutoRunCounter, setObdAutoRunCounter] = useState<number>(0);

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [useBonusInCart, setUseBonusInCart] = useState(false);

  const [oilRecords, setOilRecords] = useState<VehicleOilRecord[]>(() =>
    loadFromStorage<VehicleOilRecord[]>(STORAGE_KEYS.OIL, INITIAL_OIL_RECORDS)
  );
  const [selectedOilCarId, setSelectedOilCarId] = useState<string>(
    () => loadFromStorage<VehicleOilRecord[]>(STORAGE_KEYS.OIL, INITIAL_OIL_RECORDS)[0]?.id ?? ''
  );
  const [preferredPlateOrVin, setPreferredPlateOrVin] = useState<string>(
    () => loadFromStorage<VehicleOilRecord[]>(STORAGE_KEYS.OIL, INITIAL_OIL_RECORDS)[0]?.plateNumber ?? 'VV-777-XX'
  );

  const [bonusPoints, setBonusPoints] = useState<number>(() =>
    loadFromStorage<number>(STORAGE_KEYS.BONUS, 15)
  );

  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [activeOrderId, setActiveOrderId] = useState<string>(
    () => loadFromStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)[0]?.id ?? ''
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.OIL, JSON.stringify(oilRecords));
  }, [oilRecords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BONUS, JSON.stringify(bonusPoints));
  }, [bonusPoints]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3400);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const cartSubtotal = cart.reduce((acc, item) => {
    const effectiveUnit = item.discountPercent
      ? Math.round(item.unitPrice * (1 - item.discountPercent / 100))
      : item.unitPrice;
    return acc + effectiveUnit * item.quantity;
  }, 0);

  const promoKey = appliedPromoCode.trim().toUpperCase();
  const promoRule = PROMO_CODES[promoKey];
  const cartDiscountGel = promoRule
    ? promoRule.type === 'percent'
      ? Math.round((cartSubtotal * promoRule.value) / 100)
      : Math.min(promoRule.value, cartSubtotal)
    : 0;

  const afterPromo = Math.max(0, cartSubtotal - cartDiscountGel);
  const cartBonusUsedGel = useBonusInCart
    ? Math.min(bonusPoints, afterPromo)
    : 0;
  const cartTotalGel = Math.max(0, afterPromo - cartBonusUsedGel);

  const addServiceToCart = (
    service: ServiceCatalogItem,
    selectedOptions: Record<string, string> = {},
    customUnitPrice?: number,
    discountPercent?: number,
    note?: string
  ) => {
    const resolvedOptions: Record<string, string> = { ...selectedOptions };
    let deltaSum = 0;

    service.optionGroups.forEach((group) => {
      const explicitVal = resolvedOptions[group.key];
      const chosenId = explicitVal ?? group.options[0]?.id;
      const opt = group.options.find((o) => o.id === chosenId);
      if (opt) {
        resolvedOptions[group.key] = opt.label;
        deltaSum += opt.priceDelta;
      } else if (explicitVal) {
        resolvedOptions[group.key] = explicitVal;
      } else if (group.options[0]) {
        resolvedOptions[group.key] = group.options[0].label;
        deltaSum += group.options[0].priceDelta;
      }
    });

    const unitPrice = customUnitPrice ?? service.basePrice + deltaSum;
    const optionSignature = Object.values(resolvedOptions).join('|');
    const itemId = `${service.id}-${optionSignature}-${discountPercent ?? 0}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          serviceId: service.id,
          title: service.title,
          unitPrice,
          quantity: 1,
          selectedOptions: resolvedOptions,
          modeTag: service.modeTag,
          discountPercent,
          note,
        },
      ];
    });

    showToast(`"${service.shortTitle}" დაემატა კალათაში`);
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromoCode('');
    setUseBonusInCart(false);
  };

  const addOilRecord = (record: Omit<VehicleOilRecord, 'id'>) => {
    const id = `car-${Date.now()}`;
    const newRec: VehicleOilRecord = { ...record, id };
    setOilRecords((prev) => [newRec, ...prev]);
    setSelectedOilCarId(id);
    return id;
  };

  const updateOilRecord = (record: VehicleOilRecord) => {
    setOilRecords((prev) =>
      prev.map((r) => (r.id === record.id ? record : r))
    );
  };

  const deleteOilRecord = (id: string) => {
    setOilRecords((prev) => {
      const filtered = prev.filter((r) => r.id !== id);
      if (selectedOilCarId === id) {
        setSelectedOilCarId(filtered[0]?.id ?? '');
      }
      return filtered;
    });
  };

  const updateVehicleMileage = (id: string, newMileage: number) => {
    setOilRecords((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, currentMileage: Math.max(r.mileageAtChange, newMileage) } : r
      )
    );
  };

  const placeOrder = (payload: PlaceOrderPayload): OrderRecord => {
    const orderNum = Math.floor(10000 + Math.random() * 89999);
    const id = `VX-${orderNum}`;
    const hasOilPackage = cart.some((i) => i.serviceId === 'oil-filter-package');
    const bonusEarnedGel =
      cartTotalGel > 0 ? Math.max(1, Math.round(cartTotalGel * 0.05)) : 0;

    const technicians = [
      { name: 'ლევან კვარაცხელია', phone: '+995 577 45 90 12' },
      { name: 'დავით მაისურაძე', phone: '+995 595 31 82 40' },
      { name: 'ნიკა ჩიქოვანი', phone: '+995 591 88 14 07' },
    ];
    const tech = technicians[orderNum % technicians.length];

    const now = new Date();
    const formattedNow = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(
      now.getHours()
    ).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: OrderRecord = {
      id,
      createdAt: formattedNow,
      customerName: payload.customerName,
      phone: payload.phone,
      plateOrVin: payload.plateOrVin.toUpperCase(),
      serviceFormat: payload.serviceFormat,
      district: payload.district,
      address: payload.address,
      preferredDate: payload.preferredDate,
      preferredTime: payload.preferredTime,
      items: [...cart],
      subtotalGel: cartSubtotal,
      discountGel: cartDiscountGel,
      bonusUsedGel: cartBonusUsedGel,
      totalPaidGel: cartTotalGel,
      bonusEarnedGel,
      paymentMethod: payload.paymentMethod,
      paymentLabelKa: payload.paymentLabelKa,
      statusStep: 1,
      technicianName: tech.name,
      technicianPhone: tech.phone,
      technicianEta:
        payload.serviceFormat === 'ადგილზე მოსვლა'
          ? '30-35 წუთში ადგილზე'
          : 'ევაკუატორი 45 წუთში',
      hasOilPackage,
      oilSyncedToTracker: false,
      scenarioEvents: [],
      b2bCompanyName: payload.b2bCompanyName,
      b2bTaxId: payload.b2bTaxId,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(id);
    setBonusPoints((prev) => Math.max(0, prev - cartBonusUsedGel) + bonusEarnedGel);
    clearCart();
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setActivePage('orders');
    showToast(`შეკვეთა #${id} წარმატებით გაფორმდა! (+${bonusEarnedGel} ₾ ბონუსი)`);
    return newOrder;
  };

  const advanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextStep = Math.min(4, order.statusStep + 1) as OrderStatusStep;
        const etaMap: Record<OrderStatusStep, string> = {
          1: 'მზადდება ეკიპაჟის განაწილება',
          2: '12 წუთში მისამართზე',
          3: 'მიმდინარეობს სერვისი (დაახლ. 20 წთ)',
          4: 'დასრულებულია — სერვისი ჩაბარებულია',
        };
        return {
          ...order,
          statusStep: nextStep,
          technicianEta: etaMap[nextStep],
        };
      })
    );
  };

  const triggerOrderScenario = (
    orderId: string,
    scenario: 'tow' | 'refund' | 'weather'
  ) => {
    const timeStr = new Date().toLocaleTimeString('ka-GE', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        let newEvent: OrderScenarioEvent;
        let updatedFormat = order.serviceFormat;
        let updatedTotal = order.totalPaidGel;

        if (scenario === 'tow') {
          updatedFormat = 'მანქანის გადაყვანა სერვისში';
          newEvent = {
            id: `evt-${Date.now()}`,
            timestamp: timeStr,
            type: 'tow',
            titleKa: 'ოპერაციული სცენარი: საჭირო გახდა სერვის-ცენტრში გადაყვანა',
            descriptionKa:
              'ადგილზე დიაგნოსტიკამ აჩვენა ამწეზე შემოწმების აუცილებლობა. 60 ₾ გადაყვანის ღირებულების ნაწილად ჩაითვალა და უფასო ევაკუატორი უკვე გამოძახებულია!',
          };
        } else if (scenario === 'refund') {
          if (order.totalPaidGel <= 0) {
            newEvent = {
              id: `evt-${Date.now()}`,
              timestamp: timeStr,
              type: 'info',
              titleKa: 'AI კოდის კორექტირება',
              descriptionKa:
                'შეკვეთა სრულად დაიფარა ბონუს ქულებით (0 ₾), დამატებითი თანხის დაბრუნება საჭირო არ არის.',
            };
          } else {
            const refundGel = Math.min(
              order.totalPaidGel,
              Math.max(10, Math.round(order.totalPaidGel * 0.25))
            );
            updatedTotal = Math.max(0, order.totalPaidGel - refundGel);
            newEvent = {
              id: `evt-${Date.now()}`,
              timestamp: timeStr,
              type: 'refund',
              titleKa: `AI კოდის კორექტირება და ${refundGel} ₾ ნაწილობრივი დაბრუნება`,
              descriptionKa: `ოსტატმა დაადგინა, რომ პრობლემა უფრო მარტივია (სენსორის კონტაქტი). სხვაობა (${refundGel} ₾) ავტომატურად დაგიბრუნდათ ბარათზე.`,
              amountDeltaGel: -refundGel,
            };
          }
        } else {
          newEvent = {
            id: `evt-${Date.now()}`,
            timestamp: timeStr,
            type: 'weather',
            titleKa: 'ამინდის გამო დაგვიანება (+15 ₾ Vexel ბონუსი)',
            descriptionKa:
              'ძლიერი წვიმისა და საცობის გამო ეკიპაჟი დააგვიანებს 18 წუთით. კომპენსაციის სახით ანგარიშზე დაგერიცხათ 15 ₾ Vexel ბონუსი!',
            bonusDeltaGel: 15,
          };
        }

        return {
          ...order,
          serviceFormat: updatedFormat,
          totalPaidGel: updatedTotal,
          scenarioEvents: [newEvent, ...order.scenarioEvents],
        };
      })
    );

    if (scenario === 'weather') {
      setBonusPoints((b) => b + 15);
      showToast('დაემატა +15 ₾ ბონუსი ამინდის კომპენსაციის სახით');
    } else if (scenario === 'refund') {
      showToast('თანხის ნაწილობრივი დაბრუნება შესრულდა');
    } else {
      showToast('სერვისში გადაყვანის სცენარი გააქტიურდა');
    }
  };

  const syncOrderOilToTracker = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order || order.oilSyncedToTracker) return;

    const today = new Date().toISOString().slice(0, 10);
    const existing = oilRecords.find(
      (r) =>
        r.plateNumber.toUpperCase() === order.plateOrVin.toUpperCase() ||
        r.vin.toUpperCase() === order.plateOrVin.toUpperCase()
    );

    if (existing) {
      updateOilRecord({
        ...existing,
        lastChangeDate: today,
        mileageAtChange: existing.currentMileage,
        filtersReplaced: { oil: true, air: true, cabin: true },
      });
      setSelectedOilCarId(existing.id);
    } else {
      addOilRecord({
        plateNumber: order.plateOrVin || 'VX-100-GE',
        vin: 'JTDKN3DU5A0999001',
        makeModel: 'ავტომობილი (Vexel შეკვეთიდან)',
        lastChangeDate: today,
        mileageAtChange: 120000,
        currentMileage: 120000,
        oilBrand: 'Motul 8100 5W-30',
        viscosity: '5W-30',
        filtersReplaced: { oil: true, air: true, cabin: true },
        intervalKm: 7000,
      });
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, oilSyncedToTracker: true } : o))
    );
    showToast('ზეთის აღრიცხვა განახლდა მიმდინარე შეკვეთით!');
  };

  const runScenarioPriusP0420 = () => {
    setActivePage('diagnostics');
    setAiSubTab('obd-decoder');
    setPrefilledObd('P0420');
    setObdAutoRunCounter((c) => c + 1);
    showToast('სცენარი 1: Prius P0420 ჩეკის AI ანალიზი გაიხსნა');
  };

  const runScenarioOilDue = () => {
    setOilRecords((prev) => {
      if (prev.length === 0) {
        const urgentCar: VehicleOilRecord = {
          ...INITIAL_OIL_RECORDS[0],
          currentMileage: INITIAL_OIL_RECORDS[0].mileageAtChange + 6750,
        };
        setSelectedOilCarId(urgentCar.id);
        return [urgentCar];
      }
      const first = prev[0];
      const updatedFirst: VehicleOilRecord = {
        ...first,
        intervalKm: 7000,
        currentMileage: first.mileageAtChange + 6750,
      };
      setSelectedOilCarId(first.id);
      return [updatedFirst, ...prev.slice(1)];
    });
    setActivePage('oil-tracker');
    showToast('სცენარი 2: ზეთის შეცვლის ვადა იწურება (6,750 / 7,000 კმ)');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.CART);
    localStorage.removeItem(STORAGE_KEYS.OIL);
    localStorage.removeItem(STORAGE_KEYS.ORDERS);
    localStorage.removeItem(STORAGE_KEYS.BONUS);

    setCart([]);
    setAppliedPromoCode('');
    setUseBonusInCart(false);
    setOilRecords(INITIAL_OIL_RECORDS);
    setSelectedOilCarId(INITIAL_OIL_RECORDS[0].id);
    setPreferredPlateOrVin(INITIAL_OIL_RECORDS[0].plateNumber);
    setOrders(INITIAL_ORDERS);
    setActiveOrderId(INITIAL_ORDERS[0].id);
    setBonusPoints(15);
    setPrefilledObd('');
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setActivePage('home');
    showToast('ყველა სადემონსტრაციო მონაცემი გასუფთავდა');
  };

  return (
    <VexelContext.Provider
      value={{
        activePage,
        setActivePage,
        aiSubTab,
        setAiSubTab,
        prefilledObd,
        setPrefilledObd,
        obdAutoRunCounter,
        cart,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        appliedPromoCode,
        setAppliedPromoCode,
        useBonusInCart,
        setUseBonusInCart,
        cartSubtotal,
        cartDiscountGel,
        cartBonusUsedGel,
        cartTotalGel,
        cartItemCount,
        addServiceToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        oilRecords,
        selectedOilCarId,
        setSelectedOilCarId,
        preferredPlateOrVin,
        setPreferredPlateOrVin,
        addOilRecord,
        updateOilRecord,
        deleteOilRecord,
        updateVehicleMileage,
        bonusPoints,
        orders,
        activeOrderId,
        setActiveOrderId,
        placeOrder,
        advanceOrderStatus,
        triggerOrderScenario,
        syncOrderOilToTracker,
        runScenarioPriusP0420,
        runScenarioOilDue,
        resetDemoData,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </VexelContext.Provider>
  );
};

export function useVexel(): VexelContextValue {
  const ctx = useContext(VexelContext);
  if (!ctx) throw new Error('useVexel must be used inside VexelProvider');
  return ctx;
}
