export type LangCode = 'ru' | 'uz' | 'tj' | 'kg' | 'kz';

export type CarClass = 'economy' | 'comfort' | 'comfort_plus' | 'business';

export type DepositMode = 'no_deposit' | 'nominal_bank' | 'fleet_deposit';

export type ViewMode = 'storefront' | 'fleet_cabinet';

export interface CarListing {
  id: string;
  brandModel: string;
  year: number;
  carClass: CarClass;
  city: 'Москва' | 'Санкт-Петербург' | 'Казань';
  district: string;
  fleetName: string;
  fleetRating: number;
  dailyRateRub: number;
  schedule: '6/1' | '7/0' | '5/2';
  fuel: 'Метан / Газ' | 'АИ-92 / Автомат' | 'Гибрид';
  transmission: 'АКПП' | 'МКПП' | 'Вариатор';
  depositMode: DepositMode;
  depositRub: number;
  maskedPhone: string;
  directPhone: string;
  idleDays: number;
  seatsAvailable: number;
  badge?: string;
  isPromotedSlot?: boolean;
}

export interface LeadRecord {
  id: string;
  carId: string;
  carTitle: string;
  fleetName: string;
  driverLang: LangCode;
  maskedPhone: string;
  status: 'qualified' | 'in_call' | 'pending';
  durationSec: number;
  timestamp: string;
}
