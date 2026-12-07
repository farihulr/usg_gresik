import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BookingPage } from './components/BookingPage';
import { FacilitiesAndHistory } from './components/FacilitiesAndHistory';
import { FieldDetailModal } from './components/FieldDetailModal';
import { FieldShowcase } from './components/FieldShowcase';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ScheduleMatrix } from './components/ScheduleMatrix';
import {
  FIELDS,
  VENUE_INFO,
  buildWhatsAppUrl,
  formatDateISO,
  formatRupiah,
  generateScheduleForDate,
  getDayOffsetFromToday,
  getNextSevenDays,
  loadUserBookings,
  saveUserBookings,
} from './data/venueData';
import type {
  BookingRecord,
  CustomerCategory,
  FieldSpec,
  SelectedSlotItem,
  TimePeriod,
  TimeSlot,
} from './types/venue';

export default function App() {
  const dates = useMemo(() => getNextSevenDays(), []);
  const [activePage, setActivePage] = useState<'home' | 'booking'>('home');
  const [selectedDateISO, setSelectedDateISO] = useState<string>(dates[0].dateISO);
  const [selectedFieldFilter, setSelectedFieldFilter] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('all');
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [customerCategory, setCustomerCategory] = useState<CustomerCategory>('umum');

  const [userBookings, setUserBookings] = useState<BookingRecord[]>(() => loadUserBookings());
  const [selectedSlots, setSelectedSlots] = useState<SelectedSlotItem[]>([]);
  const [latestConfirmedBooking, setLatestConfirmedBooking] = useState<BookingRecord | null>(null);
  const [inspectedField, setInspectedField] = useState<FieldSpec | null>(null);

  // Pre-compute availability counts for the next 91 days so every calendar cell shows live slot counts
  const availableCountByDate = useMemo(() => {
    const counts: Record<string, number> = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i <= 90; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const iso = formatDateISO(d);
      const daySlots = generateScheduleForDate(iso, userBookings, i);
      counts[iso] = daySlots.filter((s) => s.status === 'available').length;
    }
    return counts;
  }, [userBookings]);

  const slotsForSelectedDate = useMemo(() => {
    const offset = Math.max(0, getDayOffsetFromToday(selectedDateISO));
    return generateScheduleForDate(selectedDateISO, userBookings, offset);
  }, [selectedDateISO, userBookings]);

  const availabilityCountByFieldForSelectedDate = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const field of FIELDS) {
      counts[field.id] = slotsForSelectedDate.filter(
        (s) => s.fieldId === field.id && s.status === 'available'
      ).length;
    }
    return counts;
  }, [slotsForSelectedDate]);

  const totalAvailableToday = availableCountByDate[dates[0].dateISO] ?? 0;

  const discountRate = customerCategory === 'civitas' ? VENUE_INFO.civitasDiscountRate : 0;
  const totalSelectedAmount = Math.round(
    selectedSlots.reduce((acc, item) => acc + item.basePrice, 0) * (1 - discountRate)
  );

  const scrollToElement = (elementId: string) => {
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      setLatestConfirmedBooking(null);
    }
    scrollToElement(sectionId);
  };

  const handleOpenBookingPage = () => {
    setLatestConfirmedBooking(null);
    setActivePage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSearch = (fieldId: string, dateISO: string, period: TimePeriod) => {
    setSelectedFieldFilter(fieldId);
    setSelectedDateISO(dateISO);
    setSelectedPeriod(period);
    setActivePage('home');
    scrollToElement('cek-jadwal');
  };

  const handleSelectFieldSchedule = (fieldId: string) => {
    setSelectedFieldFilter(fieldId);
    setActivePage('home');
    scrollToElement('cek-jadwal');
  };

  const handleToggleSlot = (
    slot: TimeSlot,
    fieldName: string,
    category: SelectedSlotItem['category']
  ) => {
    setLatestConfirmedBooking(null);
    setSelectedSlots((prev) => {
      const exists = prev.some((item) => item.slotId === slot.id);
      if (exists) {
        return prev.filter((item) => item.slotId !== slot.id);
      }
      return [
        ...prev,
        {
          slotId: slot.id,
          fieldId: slot.fieldId,
          fieldName,
          category,
          dateISO: slot.dateISO,
          hour: slot.hour,
          label: slot.label,
          basePrice: slot.price,
        },
      ];
    });
  };

  const handleRemoveSelectedSlot = (slotId: string) => {
    setSelectedSlots((prev) => prev.filter((item) => item.slotId !== slotId));
  };

  const handleConfirmBooking = (booking: BookingRecord) => {
    const nextBookings = [booking, ...userBookings];
    setUserBookings(nextBookings);
    saveUserBookings(nextBookings);
    setSelectedSlots([]);
    setLatestConfirmedBooking(booking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelBooking = (bookingCode: string) => {
    const nextBookings = userBookings.filter((b) => b.bookingCode !== bookingCode);
    setUserBookings(nextBookings);
    saveUserBookings(nextBookings);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-16 md:pb-0">
      <Header
        selectedCount={selectedSlots.length}
        activePage={activePage}
        onNavigateSection={handleNavigateSection}
        onOpenBookingPage={handleOpenBookingPage}
      />

      <main className="flex-1">
        {activePage === 'booking' ? (
          <BookingPage
            selectedDateISO={selectedDateISO}
            onSelectDate={setSelectedDateISO}
            slotsForSelectedDate={slotsForSelectedDate}
            selectedSlots={selectedSlots}
            onToggleSlot={handleToggleSlot}
            onRemoveSlot={handleRemoveSelectedSlot}
            customerCategory={customerCategory}
            onChangeCustomerCategory={setCustomerCategory}
            onConfirmBooking={handleConfirmBooking}
            latestConfirmedBooking={latestConfirmedBooking}
            onResetConfirmed={() => setLatestConfirmedBooking(null)}
            onBackToSchedule={() => {
              setActivePage('home');
              scrollToElement('cek-jadwal');
            }}
            onGoToHistory={() => handleNavigateSection('riwayat')}
          />
        ) : (
          <>
            <HeroSection
              selectedFieldFilter={selectedFieldFilter}
              selectedDateISO={selectedDateISO}
              selectedPeriod={selectedPeriod}
              totalAvailableToday={totalAvailableToday}
              onQuickSearch={handleQuickSearch}
            />

            <FieldShowcase
              availabilityCountByField={availabilityCountByFieldForSelectedDate}
              onSelectFieldSchedule={handleSelectFieldSchedule}
              onInspectField={(field) => setInspectedField(field)}
            />

            <ScheduleMatrix
              dates={dates}
              selectedDateISO={selectedDateISO}
              onSelectDate={setSelectedDateISO}
              selectedFieldFilter={selectedFieldFilter}
              onSelectFieldFilter={setSelectedFieldFilter}
              selectedPeriod={selectedPeriod}
              onSelectPeriod={setSelectedPeriod}
              onlyAvailable={onlyAvailable}
              onToggleOnlyAvailable={() => setOnlyAvailable((prev) => !prev)}
              customerCategory={customerCategory}
              onChangeCustomerCategory={setCustomerCategory}
              slotsForSelectedDate={slotsForSelectedDate}
              availableCountByDate={availableCountByDate}
              selectedSlots={selectedSlots}
              onToggleSlot={handleToggleSlot}
              onClearSelection={() => setSelectedSlots([])}
              onOpenBookingDrawer={handleOpenBookingPage}
            />

            <FacilitiesAndHistory
              bookings={userBookings}
              onCancelBooking={handleCancelBooking}
            />
          </>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-display font-bold text-white">{VENUE_INFO.name}</p>
            <p className="text-xs text-slate-400 mt-1">{VENUE_INFO.address}</p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 mt-2 tabular-nums"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp Admin {VENUE_INFO.whatsapp}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a
              href="#lapangan"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('lapangan');
              }}
              className="hover:text-white transition-colors"
            >
              Lapangan
            </a>
            <a
              href="#cek-jadwal"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('cek-jadwal');
              }}
              className="hover:text-white transition-colors"
            >
              Cek Jadwal
            </a>
            <a
              href="#fasilitas"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('fasilitas');
              }}
              className="hover:text-white transition-colors"
            >
              Fasilitas
            </a>
            <a
              href="#riwayat"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('riwayat');
              }}
              className="hover:text-white transition-colors"
            >
              Riwayat Booking
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar (compact height <= 60px, under 15% mobile viewport cap) */}
      {activePage === 'home' && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-15 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 flex items-center justify-between gap-3">
          {selectedSlots.length > 0 ? (
            <>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500 tabular-nums">
                  {selectedSlots.length} Jam Dipilih
                </p>
                <p className="font-display text-sm font-bold text-slate-900 tabular-nums truncate">
                  {formatRupiah(totalSelectedAmount)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenBookingPage}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Halaman Booking</span>
              </button>
            </>
          ) : (
            <>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-600 text-emerald-700 text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WA {VENUE_INFO.whatsapp}</span>
              </a>
              <button
                type="button"
                onClick={handleOpenBookingPage}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer min-h-[40px]"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Halaman Booking</span>
              </button>
            </>
          )}
        </div>
      )}

      <FieldDetailModal
        field={inspectedField}
        onClose={() => setInspectedField(null)}
        onCheckSchedule={handleSelectFieldSchedule}
      />
    </div>
  );
}
