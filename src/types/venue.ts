export type SportCategory = 'Sepak Bola' | 'Mini Soccer' | 'Futsal';

export type TimePeriod = 'all' | 'pagi' | 'siang' | 'sore' | 'malam';

export type SlotStatus = 'available' | 'booked' | 'maintenance';

export type CustomerCategory = 'umum' | 'civitas';

export type PaymentMethod = 'bri' | 'bca' | 'qris' | 'loket';

export type PaymentStatus = 'confirmed' | 'pending_verification';

export interface FieldSpec {
  id: string;
  name: string;
  shortName: string;
  category: SportCategory;
  format: string;
  surface: string;
  dimensions: string;
  lighting: string;
  capacity: string;
  image: string;
  description: string;
  regularPrice: number;
  primePrice: number;
  highlights: string[];
}

export interface TimeSlot {
  id: string;
  fieldId: string;
  dateISO: string;
  hour: number;
  label: string;
  period: Exclude<TimePeriod, 'all'>;
  isPrime: boolean;
  price: number;
  status: SlotStatus;
  bookedBy?: string;
  bookingCode?: string;
  isUserBooking?: boolean;
}

export interface SelectedSlotItem {
  slotId: string;
  fieldId: string;
  fieldName: string;
  category: SportCategory;
  dateISO: string;
  hour: number;
  label: string;
  basePrice: number;
}

export interface BookingRecord {
  bookingCode: string;
  createdAt: string;
  customerName: string;
  teamName: string;
  phone: string;
  email: string;
  customerCategory: CustomerCategory;
  nimOrNidn?: string;
  paymentMethod: PaymentMethod;
  notes?: string;
  discountAmount: number;
  totalAmount: number;
  slots: SelectedSlotItem[];
}
