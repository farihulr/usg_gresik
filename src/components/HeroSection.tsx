import { Calendar, Clock, MapPin, MessageCircle, Search } from 'lucide-react';
import { useState } from 'react';
import type { DateOption } from '../data/venueData';
import {
  FIELDS,
  HERO_STADIUM_IMAGE,
  VENUE_INFO,
  buildWhatsAppUrl,
} from '../data/venueData';
import type { TimePeriod } from '../types/venue';

interface HeroSectionProps {
  dates: DateOption[];
  selectedFieldFilter: string;
  selectedDateISO: string;
  selectedPeriod: TimePeriod;
  totalAvailableToday: number;
  onQuickSearch: (fieldId: string, dateISO: string, period: TimePeriod) => void;
}

export function HeroSection({
  dates,
  selectedFieldFilter,
  selectedDateISO,
  selectedPeriod,
  totalAvailableToday,
  onQuickSearch,
}: HeroSectionProps) {
  const [draftField, setDraftField] = useState<string>(selectedFieldFilter);
  const [draftDate, setDraftDate] = useState<string>(selectedDateISO);
  const [draftPeriod, setDraftPeriod] = useState<TimePeriod>(selectedPeriod);
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(draftField, draftDate, draftPeriod);
  };

  return (
    <section id="beranda" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-12 lg:pb-12">
        {/* 2-Column Balanced Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-emerald-700 mb-3">
              Universitas Sunan Gresik · Sidayu, Kabupaten Gresik
            </p>
            <h1
              className="font-display font-extrabold tracking-tight text-slate-900 leading-[1.12] max-w-xl"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Cek Jadwal &amp; Booking Lapangan Stadion USG
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Pusat olahraga terpadu Universitas Sunan Gresik untuk pertandingan sepak bola 11v11,
              mini soccer, dan futsal indoor. Lihat ketersediaan jam kosong secara langsung dan
              amankan jadwal tim Anda dalam hitungan detik.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#cek-jadwal"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                Cek Jadwal Tersedia
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WA Admin {VENUE_INFO.whatsapp}</span>
              </a>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 tabular-nums">
              {totalAvailableToday} slot tersedia hari ini · Buka {VENUE_INFO.operationalHours}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[260px] lg:min-h-[360px] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
              {!imgError ? (
                <img
                  src={HERO_STADIUM_IMAGE}
                  alt="Stadion USG Universitas Sunan Gresik dengan lapangan rumput hijau dan lampu sorot stadion"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 p-8 text-center text-white">
                  <MapPin className="w-10 h-10 text-emerald-400 mb-3" />
                  <p className="font-display font-bold text-lg">Stadion USG Sunan Gresik</p>
                  <p className="text-sm text-slate-300 mt-1">Kompleks Olahraga Sidayu, Kab. Gresik</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-4 left-4 right-4 text-white flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="font-display font-bold text-base sm:text-lg leading-tight">
                    Kompleks Stadion USG
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200">
                    {VENUE_INFO.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gelora.id-style Quick Availability Filter Bar */}
        <form
          onSubmit={handleSubmit}
          aria-label="Cari jadwal lapangan tersedia"
          className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          <div className="lg:col-span-4">
            <label
              htmlFor="quick-field"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Pilih Lapangan
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="quick-field"
                value={draftField}
                onChange={(e) => setDraftField(e.target.value)}
                className="w-full h-11 pl-9 pr-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
              >
                <option value="all">Semua Lapangan (4 Venue USG)</option>
                {FIELDS.map((field) => (
                  <option key={field.id} value={field.id}>
                    {field.shortName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="quick-date"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Tanggal Main
            </label>
            <div className="relative">
              <Calendar
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="quick-date"
                value={draftDate}
                onChange={(e) => setDraftDate(e.target.value)}
                className="w-full h-11 pl-9 pr-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
              >
                {dates.map((d) => (
                  <option key={d.dateISO} value={d.dateISO}>
                    {d.relativeLabel === 'Hari Ini' || d.relativeLabel === 'Besok'
                      ? `${d.relativeLabel} · ${d.dateNumber} ${d.monthShort}`
                      : d.fullLabel}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="quick-period"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Sesi Waktu
            </label>
            <div className="relative">
              <Clock
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="quick-period"
                value={draftPeriod}
                onChange={(e) => setDraftPeriod(e.target.value as TimePeriod)}
                className="w-full h-11 pl-9 pr-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
              >
                <option value="all">Semua Jam (06:00 – 23:00)</option>
                <option value="pagi">Pagi (06:00 – 11:00)</option>
                <option value="siang">Siang (11:00 – 15:00)</option>
                <option value="sore">Sore (15:00 – 18:00)</option>
                <option value="malam">Malam (18:00 – 23:00)</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full h-11 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Cek Jadwal</span>
            </button>
          </div>
        </form>

        {/* Full-Width 4-Column Venue Summary Strip */}
        <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Venue Tersedia</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              4 Lapangan Aktif
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Standar Lapangan Utama</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              105 × 68 m FIFA Hybrid
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Jam Operasional</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              06:00 – 23:00 WIB
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Tarif Khusus Kampus</p>
            <p className="mt-1 font-display text-lg font-bold text-emerald-700 tabular-nums">
              Diskon 20% Civitas USG
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
