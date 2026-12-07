import { CalendarDays, Check, CheckCircle2, Lock, ShoppingBag, Wrench } from 'lucide-react';
import type { DateOption } from '../data/venueData';
import {
  FIELDS,
  VENUE_INFO,
  formatRupiah,
  getDateOptionFromISO,
} from '../data/venueData';
import type { CustomerCategory, SelectedSlotItem, TimePeriod, TimeSlot } from '../types/venue';
import { CalendarGrid } from './CalendarPicker';

interface ScheduleMatrixProps {
  dates: DateOption[];
  selectedDateISO: string;
  onSelectDate: (dateISO: string) => void;
  selectedFieldFilter: string;
  onSelectFieldFilter: (fieldId: string) => void;
  selectedPeriod: TimePeriod;
  onSelectPeriod: (period: TimePeriod) => void;
  onlyAvailable: boolean;
  onToggleOnlyAvailable: () => void;
  customerCategory: CustomerCategory;
  onChangeCustomerCategory: (cat: CustomerCategory) => void;
  slotsForSelectedDate: TimeSlot[];
  availableCountByDate: Record<string, number>;
  selectedSlots: SelectedSlotItem[];
  onToggleSlot: (slot: TimeSlot, fieldName: string, category: SelectedSlotItem['category']) => void;
  onClearSelection: () => void;
  onOpenBookingDrawer: () => void;
}

const PERIOD_OPTIONS: { value: TimePeriod; label: string }[] = [
  { value: 'all', label: 'Semua Jam' },
  { value: 'pagi', label: 'Pagi (06–11)' },
  { value: 'siang', label: 'Siang (11–15)' },
  { value: 'sore', label: 'Sore (15–18)' },
  { value: 'malam', label: 'Malam (18–23)' },
];

export function ScheduleMatrix({
  dates,
  selectedDateISO,
  onSelectDate,
  selectedFieldFilter,
  onSelectFieldFilter,
  selectedPeriod,
  onSelectPeriod,
  onlyAvailable,
  onToggleOnlyAvailable,
  customerCategory,
  onChangeCustomerCategory,
  slotsForSelectedDate,
  availableCountByDate,
  selectedSlots,
  onToggleSlot,
  onClearSelection,
  onOpenBookingDrawer,
}: ScheduleMatrixProps) {
  const selectedIds = new Set(selectedSlots.map((s) => s.slotId));
  const discountRate = customerCategory === 'civitas' ? VENUE_INFO.civitasDiscountRate : 0;

  const visibleFields =
    selectedFieldFilter === 'all'
      ? FIELDS
      : FIELDS.filter((f) => f.id === selectedFieldFilter);

  const selectedDateObj = getDateOptionFromISO(selectedDateISO);
  const totalAvailableForSelectedDate = slotsForSelectedDate.filter(
    (s) => s.status === 'available'
  ).length;

  const totalBase = selectedSlots.reduce((acc, item) => acc + item.basePrice, 0);
  const totalDiscount = Math.round(totalBase * discountRate);
  const totalPayable = totalBase - totalDiscount;

  return (
    <section id="cek-jadwal" className="py-12 lg:py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Cek Jadwal Ketersediaan Lapangan
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
              Pilih tanggal pada kalender lalu klik jam main yang masih kosong. Anda dapat memilih
              beberapa jam sekaligus dalam satu pesanan.
            </p>
          </div>

          {/* Pricing Tier Switcher (Workspace Control, NOT in top header) */}
          <div
            role="group"
            aria-label="Pilih kategori tarif"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => onChangeCustomerCategory('umum')}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                customerCategory === 'umum'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tarif Umum
            </button>
            <button
              type="button"
              onClick={() => onChangeCustomerCategory('civitas')}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                customerCategory === 'civitas'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Civitas USG (-20%)
            </button>
          </div>
        </div>

        {/* Interactive Monthly Calendar + Selected Date Quick Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-5 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-200">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900">
                <CalendarDays className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Kalender Tanggal Main</span>
              </div>
              <span className="text-[11px] text-slate-500">Angka hijau = slot kosong</span>
            </div>

            <CalendarGrid
              selectedDateISO={selectedDateISO}
              onSelectDate={onSelectDate}
              availableCountByDate={availableCountByDate}
            />
          </div>

          <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-emerald-700">Tanggal Terpilih</p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900">
                {selectedDateObj.fullLabel}
              </h3>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                Tersedia{' '}
                <span className="font-bold text-emerald-700">
                  {totalAvailableForSelectedDate} jam kosong
                </span>{' '}
                di 4 lapangan Stadion USG untuk tanggal ini.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-600 mb-2.5">
                Pintasan 7 Hari Terdekat
              </p>
              <div
                role="tablist"
                aria-label="Pintasan 7 hari terdekat"
                className="flex overflow-x-auto pb-1 snap-x sm:grid sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-7 gap-2"
              >
                {dates.map((date) => {
                  const isActive = date.dateISO === selectedDateISO;
                  const availCount = availableCountByDate[date.dateISO] ?? 0;

                  return (
                    <button
                      key={date.dateISO}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectDate(date.dateISO)}
                      className={`min-w-[104px] sm:min-w-0 snap-start p-2.5 rounded-lg border text-left transition-colors cursor-pointer flex flex-col justify-between shrink-0 ${
                        isActive
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold ${
                          isActive ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        {date.relativeLabel}
                      </span>
                      <span className="text-xs font-bold tabular-nums mt-0.5">
                        {date.dateNumber} {date.monthShort}
                      </span>
                      <span
                        className={`text-[11px] font-medium tabular-nums mt-1 ${
                          isActive ? 'text-slate-300' : 'text-emerald-700'
                        }`}
                      >
                        {availCount} jam
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Booking dibuka hingga 90 hari ke depan</span>
              <button
                type="button"
                onClick={() => onSelectDate(dates[0].dateISO)}
                className="text-emerald-700 font-semibold hover:underline cursor-pointer"
              >
                Kembali ke Hari Ini
              </button>
            </div>
          </div>
        </div>

        {/* Filter Toolbar: Field Tabs + Time Period + Only Available */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
          <div className="flex overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectFieldFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                selectedFieldFilter === 'all'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Semua Lapangan
            </button>
            {FIELDS.map((field) => (
              <button
                key={field.id}
                type="button"
                onClick={() => onSelectFieldFilter(field.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  selectedFieldFilter === field.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {field.shortName}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex overflow-x-auto items-center gap-1 p-1 rounded-lg bg-white border border-slate-200 max-w-full">
              {PERIOD_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onSelectPeriod(opt.value)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] ${
                    selectedPeriod === opt.value
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 cursor-pointer select-none min-h-[40px]">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={onToggleOnlyAvailable}
                className="w-4 h-4 rounded accent-emerald-600 cursor-pointer"
              />
              <span className="whitespace-nowrap">Hanya Tersedia</span>
            </label>
          </div>
        </div>

        {/* Status Legend (Explicit Icon + Label, never color alone) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-xs text-slate-600">
          <p className="font-medium text-slate-800">
            Menampilkan jadwal untuk <span className="font-bold">{selectedDateObj.fullLabel}</span>
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded border border-emerald-500 bg-white inline-block" />
              <span>Tersedia</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>Dipilih</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span>Terbooking</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              <span>Perawatan</span>
            </span>
          </div>
        </div>

        {/* Field Schedule Rows */}
        <div className="space-y-8">
          {visibleFields.map((field) => {
            const fieldSlotsAll = slotsForSelectedDate.filter((s) => s.fieldId === field.id);
            const availableTotal = fieldSlotsAll.filter((s) => s.status === 'available').length;

            const filteredSlots = fieldSlotsAll.filter((slot) => {
              if (selectedPeriod !== 'all' && slot.period !== selectedPeriod) return false;
              if (onlyAvailable && slot.status !== 'available') return false;
              return true;
            });

            return (
              <div
                key={field.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="px-4 sm:px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-emerald-700">{field.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{field.format}</span>
                      <span aria-hidden="true">·</span>
                      <span>{field.surface}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                      {field.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <p className="text-xs sm:text-sm font-semibold text-emerald-700 tabular-nums">
                      {availableTotal} dari {fieldSlotsAll.length} slot tersedia
                    </p>
                    <button
                      type="button"
                      onClick={onOpenBookingDrawer}
                      className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[36px]"
                    >
                      Halaman Booking
                    </button>
                  </div>
                </div>

                {filteredSlots.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    Tidak ada slot tersedia untuk filter sesi waktu ini. Coba ubah filter ke{' '}
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPeriod('all');
                        if (onlyAvailable) onToggleOnlyAvailable();
                      }}
                      className="text-emerald-700 font-semibold underline cursor-pointer"
                    >
                      tampilkan semua jam
                    </button>
                    .
                  </div>
                ) : (
                  <div className="p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {filteredSlots.map((slot) => {
                      const isSelected = selectedIds.has(slot.id);
                      const effectivePrice = Math.round(slot.price * (1 - discountRate));

                      if (slot.status === 'booked') {
                        return (
                          <div
                            key={slot.id}
                            aria-disabled="true"
                            className="p-3 rounded-lg border border-slate-200 bg-slate-100/80 text-slate-500 flex flex-col justify-between min-h-[96px]"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-mono text-xs font-semibold tabular-nums text-slate-500">
                                {slot.label}
                              </span>
                              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                            </div>
                            <div className="mt-2">
                              <p className="text-xs font-semibold text-slate-600">Terbooking</p>
                              <p className="text-[11px] text-slate-500 truncate" title={slot.bookedBy}>
                                {slot.bookedBy || 'Tim Terjadwal'}
                              </p>
                            </div>
                          </div>
                        );
                      }

                      if (slot.status === 'maintenance') {
                        return (
                          <div
                            key={slot.id}
                            aria-disabled="true"
                            className="p-3 rounded-lg border border-amber-200 bg-amber-50/70 text-amber-800 flex flex-col justify-between min-h-[96px]"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-mono text-xs font-semibold tabular-nums">
                                {slot.label}
                              </span>
                              <Wrench className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                            </div>
                            <div className="mt-2">
                              <p className="text-xs font-semibold">Perawatan</p>
                              <p className="text-[11px] text-amber-700 truncate">
                                Pemeliharaan Rutin
                              </p>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => onToggleSlot(slot, field.name, field.category)}
                          aria-pressed={isSelected}
                          className={`p-3 rounded-lg border text-left transition-all flex flex-col justify-between min-h-[96px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                            isSelected
                              ? 'bg-emerald-600 border-emerald-700 text-white shadow-xs'
                              : 'bg-white border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 text-slate-900'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 w-full">
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums ${
                                isSelected ? 'text-white' : 'text-slate-900'
                              }`}
                            >
                              {slot.label}
                            </span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                            )}
                          </div>

                          <div className="mt-2">
                            <p
                              className={`font-display text-sm font-bold tabular-nums ${
                                isSelected ? 'text-white' : 'text-slate-900'
                              }`}
                            >
                              {formatRupiah(effectivePrice)}
                            </p>
                            <p
                              className={`text-[11px] font-medium mt-0.5 ${
                                isSelected ? 'text-emerald-100' : 'text-emerald-700'
                              }`}
                            >
                              {isSelected ? 'Dipilih' : 'Tersedia'}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selection Summary Action Bar */}
        {selectedSlots.length > 0 && (
          <div className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div>
                <p className="text-xs text-slate-400">Jadwal Dipilih</p>
                <p className="font-display text-base font-bold tabular-nums">
                  {selectedSlots.length} Jam · {new Set(selectedSlots.map((s) => s.fieldId)).size}{' '}
                  Lapangan
                </p>
              </div>
              <div className="h-8 w-px bg-slate-700 hidden sm:block" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-400">
                  Total Estimasi{' '}
                  {customerCategory === 'civitas' ? '(Sudah Diskon Civitas 20%)' : '(Tarif Umum)'}
                </p>
                <p className="font-display text-lg font-bold text-emerald-400 tabular-nums">
                  {formatRupiah(totalPayable)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onClearSelection}
                className="px-4 py-2.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs sm:text-sm font-medium text-slate-200 transition-colors cursor-pointer"
              >
                Reset Pilihan
              </button>
              <button
                type="button"
                onClick={onOpenBookingDrawer}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Deal &amp; Lanjut Isi Data</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
