import type { BookingRecord, FieldSpec, TimePeriod, TimeSlot } from '../types/venue';

export const HERO_STADIUM_IMAGE = '/src/assets/images/hero_stadion_usg_1796623138725.jpg';

export const VENUE_INFO = {
  name: 'Stadion USG — Universitas Sunan Gresik',
  shortBrand: 'Stadion USG',
  address: 'Jl. Raya Kertosono–Sidayu KM 2, Kec. Sidayu, Kab. Gresik, Jawa Timur 61153',
  operationalHours: '06:00 – 23:00 WIB',
  phone: '+62 822-3129-0386',
  whatsapp: '+62 822-3129-0386',
  whatsappRaw: '6282231290386',
  whatsappUrl: 'https://wa.me/6282231290386',
  email: 'reservasi.stadion@usg.ac.id',
  civitasDiscountRate: 0.2,
};

export const BANK_ACCOUNTS = {
  bri: {
    bankName: 'Bank BRI',
    accountNumber: '0026-01-048291-50-7',
    accountNumberClean: '002601048291507',
    accountHolder: 'Pengelola Stadion USG Sunan Gresik',
    branch: 'KCP Sidayu Gresik',
  },
  bca: {
    bankName: 'Bank BCA',
    accountNumber: '1500-8842-91',
    accountNumberClean: '1500884291',
    accountHolder: 'Yayasan Universitas Sunan Gresik',
    branch: 'KCU Gresik',
  },
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Halo Admin Stadion USG Universitas Sunan Gresik, saya ingin menanyakan jadwal dan booking lapangan.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/6282231290386?text=${text}`;
}

export const FIELDS: FieldSpec[] = [
  {
    id: 'lapangan-utama',
    name: 'Lapangan Utama Stadion USG',
    shortName: 'Lapangan Utama (11v11)',
    category: 'Sepak Bola',
    format: '11 vs 11 Standar FIFA',
    surface: 'Rumput Alami Hybrid Bermuda',
    dimensions: '105 m × 68 m',
    lighting: 'Lampu Sorot 1.000 Lux (4 Menara)',
    capacity: 'Tribun Utama 3.500 Kursi',
    image: '/src/assets/images/field_main_soccer_1796623138109.jpg',
    description:
      'Lapangan utama kebanggaan Universitas Sunan Gresik dengan drainase sub-surface cepat, ruang ganti tim ber-AC, bangku cadangan tertutup, dan papan skor digital.',
    regularPrice: 650000,
    primePrice: 900000,
    highlights: [
      'Drainase cepat anti genangan hujan',
      '2 Ruang ganti pemain & wasit ber-AC',
      'Akses papan skor elektronik & sound system',
      'Free air mineral 2 dus per sesi (2 jam)',
    ],
  },
  {
    id: 'mini-soccer-a',
    name: 'USG Mini Soccer Arena A',
    shortName: 'Mini Soccer Arena A (7v7)',
    category: 'Mini Soccer',
    format: '7 vs 7 / 8 vs 8',
    surface: 'Sintetis Monofilament FIFA Quality',
    dimensions: '54 m × 34 m',
    lighting: 'LED Floodlight 450 Lux Anti-Silau',
    capacity: 'Bench Pemain & Area Suporter',
    image: '/src/assets/images/field_mini_soccer_1796623138307.jpg',
    description:
      'Arena mini soccer outdoor dengan rumput sintetis berketebalan 50 mm berperedam karet EPDM, dikelilingi jaring pengaman tinggi dan area tunggu teduh.',
    regularPrice: 350000,
    primePrice: 500000,
    highlights: [
      'Rumput sintetis 50 mm lembut & aman untuk lutut',
      'Free 2 bola pertandingan & rompi 2 set',
      'Area tunggu & loker penyimpanan di pinggir lapangan',
      'Dekat kantin kampus & musholla',
    ],
  },
  {
    id: 'mini-soccer-b',
    name: 'USG Mini Soccer Arena B',
    shortName: 'Mini Soccer Arena B (7v7)',
    category: 'Mini Soccer',
    format: '7 vs 7',
    surface: 'Sintetis Monofilament Pro',
    dimensions: '50 m × 32 m',
    lighting: 'LED Floodlight 400 Lux',
    capacity: 'Bench Pemain & Tribun Samping',
    image: '/src/assets/images/field_mini_soccer_1796623138307.jpg',
    description:
      'Pilihan favorit komunitas dan mahasiswa USG untuk sparing rutin sore hingga malam hari. Permukaan rata dengan pantulan bola konsisten.',
    regularPrice: 325000,
    primePrice: 475000,
    highlights: [
      'Pencahayaan LED merata tanpa bayangan keras',
      'Free rompi latihan & 2 bola standar FIFA',
      'Akses langsung ke shower bilas & loker',
      'Parkir motor & mobil tepat di depan arena',
    ],
  },
  {
    id: 'gor-futsal',
    name: 'GOR Futsal Sunan Gresik',
    shortName: 'GOR Futsal Indoor',
    category: 'Futsal',
    format: '5 vs 5 Indoor',
    surface: 'Vinyl Interlock Standar Nasional',
    dimensions: '40 m × 20 m',
    lighting: 'High-Bay LED Gymnasium 500 Lux',
    capacity: 'Tribun Indoor 450 Penonton',
    image: '/src/assets/images/field_futsal_indoor_1796623139111.jpg',
    description:
      'Gelanggang olahraga tertutup bebas hujan dan terik matahari dengan sirkulasi udara silang tinggi, lantai vinyl berdaya cengkeram optimal, dan papan skor digital.',
    regularPrice: 150000,
    primePrice: 220000,
    highlights: [
      'Bebas cuaca hujan maupun panas siang hari',
      'Lantai vinyl empuk berstandar kompetisi nasional',
      'Papan skor digital & timer otomatis',
      'Tersedia sewa sepatu futsal & pelindung tulang kering',
    ],
  },
];

export const VENUE_FACILITIES = [
  {
    title: 'Rumput Hybrid & Sintetis Bersertifikasi',
    detail: 'Perawatan pemotongan dan penyisiran rutin setiap pekan dengan sistem drainase bawah tanah.',
  },
  {
    title: 'Lampu Sorot Malam 1.000 Lux',
    detail: 'Mendukung pertandingan malam hingga pukul 23:00 WIB dengan pencahayaan merata dan ramah kamera.',
  },
  {
    title: 'Ruang Ganti, Loker & Shower Air Bersih',
    detail: '4 kamar ganti tim terpisah lengkap dengan loker kunci pribadi, toilet, dan ruang bilas.',
  },
  {
    title: 'Musholla, Kantin Sehat & Parkir Bus',
    detail: 'Area parkir kapasitas 120 mobil dan 400 motor serta akses mudah untuk bus tim tamu.',
  },
];

export const DAY_NAMES_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
export const FULL_DAY_NAMES_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];
export const MONTH_NAMES_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];
export const FULL_MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export interface DateOption {
  dateISO: string;
  shortDay: string;
  fullDay: string;
  dateNumber: string;
  monthShort: string;
  relativeLabel: string;
  fullLabel: string;
}

export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateISO(dateISO: string): Date {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setHours(0, 0, 0, 0);
  return dt;
}

export function getDayOffsetFromToday(dateISO: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = parseDateISO(dateISO);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDateOptionFromISO(dateISO: string): DateOption {
  const d = parseDateISO(dateISO);
  const offset = getDayOffsetFromToday(dateISO);
  const shortDay = DAY_NAMES_ID[d.getDay()];
  const fullDay = FULL_DAY_NAMES_ID[d.getDay()];
  const dateNumber = String(d.getDate());
  const monthShort = MONTH_NAMES_ID[d.getMonth()];
  const fullMonth = FULL_MONTH_NAMES_ID[d.getMonth()];
  const relativeLabel = offset === 0 ? 'Hari Ini' : offset === 1 ? 'Besok' : shortDay;

  return {
    dateISO,
    shortDay,
    fullDay,
    dateNumber,
    monthShort,
    relativeLabel,
    fullLabel: `${fullDay}, ${dateNumber} ${fullMonth} ${d.getFullYear()}`,
  };
}

export function getNextSevenDays(): DateOption[] {
  const result: DateOption[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    result.push(getDateOptionFromISO(formatDateISO(d)));
  }
  return result;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getPeriodFromHour(hour: number): Exclude<TimePeriod, 'all'> {
  if (hour < 11) return 'pagi';
  if (hour < 15) return 'siang';
  if (hour < 18) return 'sore';
  return 'malam';
}

export function isPrimeHour(hour: number): boolean {
  return hour >= 15;
}

const PRESET_TEAMS = [
  'UKM Sepak Bola USG',
  'HIMA Teknik Industri',
  'Sidayu Putra FC',
  'Kertosono United',
  'Dosen & Staf USG FC',
  'Gresik Utara Academy',
  'BEM Fakultas Ekonomi',
  'Pantura Mini Soccer',
];

function deterministicHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

export const OPERATING_HOURS = Array.from({ length: 17 }, (_, i) => i + 6); // 06:00 - 22:00 (last slot 22:00-23:00)

export function generateScheduleForDate(
  dateISO: string,
  userBookings: BookingRecord[],
  dayOffsetIndex: number
): TimeSlot[] {
  const userSlotMap = new Map<string, BookingRecord>();
  for (const booking of userBookings) {
    for (const slot of booking.slots) {
      userSlotMap.set(slot.slotId, booking);
    }
  }

  const slots: TimeSlot[] = [];

  for (const field of FIELDS) {
    for (const hour of OPERATING_HOURS) {
      const slotId = `${field.id}__${dateISO}__${String(hour).padStart(2, '0')}`;
      const startStr = `${String(hour).padStart(2, '0')}:00`;
      const endStr = `${String(hour + 1).padStart(2, '0')}:00`;
      const prime = isPrimeHour(hour);
      const price = prime ? field.primePrice : field.regularPrice;
      const period = getPeriodFromHour(hour);

      const matchedUserBooking = userSlotMap.get(slotId);
      if (matchedUserBooking) {
        slots.push({
          id: slotId,
          fieldId: field.id,
          dateISO,
          hour,
          label: `${startStr} – ${endStr}`,
          period,
          isPrime: prime,
          price,
          status: 'booked',
          bookedBy: matchedUserBooking.teamName || matchedUserBooking.customerName,
          bookingCode: matchedUserBooking.bookingCode,
          isUserBooking: true,
        });
        continue;
      }

      // Maintenance window for natural grass main field on Tue/Fri at 12:00-13:00
      if (field.id === 'lapangan-utama' && hour === 12 && dayOffsetIndex % 2 === 0) {
        slots.push({
          id: slotId,
          fieldId: field.id,
          dateISO,
          hour,
          label: `${startStr} – ${endStr}`,
          period,
          isPrime: prime,
          price,
          status: 'maintenance',
          bookedBy: 'Perawatan Rumput',
        });
        continue;
      }

      // Deterministic occupancy so prime hours (~40% booked) and off-peak (~15% booked) feel realistic
      const seed = deterministicHash(`${field.id}-${dateISO}-${hour}`);
      const occupancyThreshold = prime ? 42 : 16;
      const isPresetBooked = seed % 100 < occupancyThreshold;

      if (isPresetBooked) {
        const team = PRESET_TEAMS[seed % PRESET_TEAMS.length];
        slots.push({
          id: slotId,
          fieldId: field.id,
          dateISO,
          hour,
          label: `${startStr} – ${endStr}`,
          period,
          isPrime: prime,
          price,
          status: 'booked',
          bookedBy: team,
        });
      } else {
        slots.push({
          id: slotId,
          fieldId: field.id,
          dateISO,
          hour,
          label: `${startStr} – ${endStr}`,
          period,
          isPrime: prime,
          price,
          status: 'available',
        });
      }
    }
  }

  return slots;
}

const STORAGE_KEY = 'usg_stadium_bookings_v1';

export function loadUserBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUserBookings(bookings: BookingRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota issues safely
  }
}
