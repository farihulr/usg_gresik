import { CalendarCheck, Clock, MapPin, MessageCircle, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { VENUE_FACILITIES, VENUE_INFO, buildWhatsAppUrl, formatRupiah } from '../data/venueData';
import type { BookingRecord } from '../types/venue';

interface FacilitiesAndHistoryProps {
  bookings: BookingRecord[];
  onCancelBooking: (bookingCode: string) => void;
}

export function FacilitiesAndHistory({
  bookings,
  onCancelBooking,
}: FacilitiesAndHistoryProps) {
  const [searchCode, setSearchCode] = useState('');

  const filteredBookings = bookings.filter((b) => {
    const q = searchCode.trim().toLowerCase();
    if (!q) return true;
    return (
      b.bookingCode.toLowerCase().includes(q) ||
      b.customerName.toLowerCase().includes(q) ||
      b.teamName.toLowerCase().includes(q) ||
      b.phone.toLowerCase().includes(q)
    );
  });

  const paymentLabel = (method: BookingRecord['paymentMethod']) => {
    if (method === 'bri') return 'Transfer Bank BRI';
    if (method === 'bca') return 'Transfer Bank BCA';
    if (method === 'qris') return 'QR Code (QRIS)';
    return 'Loket Stadion';
  };

  return (
    <>
      {/* Fasilitas & Lokasi Stadion USG */}
      <section id="fasilitas" className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Fasilitas &amp; Lokasi Stadion USG
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Kompleks Stadion Universitas Sunan Gresik terbuka bagi mahasiswa, civitas akademika,
                klub lokal Gresik, hingga turnamen umum dengan tata kelola profesional.
              </p>

              <div className="pt-4 border-t border-slate-200 space-y-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">Alamat Kampus &amp; Stadion</p>
                    <p className="text-slate-600">{VENUE_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">Jam Operasional Harian</p>
                    <p className="text-slate-600 tabular-nums">
                      Senin – Minggu · {VENUE_INFO.operationalHours}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">WhatsApp Pengelola Stadion USG</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold underline tabular-nums mt-0.5"
                    >
                      <span>Chat WA {VENUE_INFO.whatsapp}</span>
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">{VENUE_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VENUE_FACILITIES.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col justify-between"
                >
                  <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Riwayat & Cek Kode Booking */}
      <section id="riwayat" className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Riwayat &amp; Cek Kode Booking
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Daftar reservasi yang telah Anda buat tersimpan otomatis di perangkat ini.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="Cari kode USG-... atau nama tim"
                aria-label="Cari kode booking atau nama tim"
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50 text-center">
              <CalendarCheck className="w-8 h-8 text-slate-400 mx-auto mb-2" aria-hidden="true" />
              <p className="font-display text-base font-semibold text-slate-900">
                {bookings.length === 0
                  ? 'Belum ada reservasi yang Anda buat'
                  : 'Kode booking atau nama tim tidak ditemukan'}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {bookings.length === 0
                  ? 'Pilih slot jam tersedia di atas untuk melakukan booking lapangan Stadion USG.'
                  : 'Coba periksa kembali kode booking USG-... Anda.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBookings.map((booking) => (
                <article
                  key={booking.bookingCode}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                        {booking.bookingCode}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        Terkonfirmasi · {paymentLabel(booking.paymentMethod)}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                      {booking.teamName} — {booking.customerName}
                    </h3>
                    <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                      WA Pemesan: {booking.phone} ·{' '}
                      {booking.customerCategory === 'civitas' ? 'Civitas USG' : 'Umum'}
                    </p>

                    <div className="mt-3 space-y-1 text-xs sm:text-sm text-slate-700">
                      {booking.slots.map((slot) => (
                        <p key={slot.slotId} className="tabular-nums">
                          {slot.fieldName} · {slot.dateISO} · {slot.label} WIB
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">Total Pembayaran</p>
                      <p className="font-display font-bold text-slate-900 tabular-nums">
                        {formatRupiah(booking.totalAmount)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Halo Admin Stadion USG, saya ingin konfirmasi/cek booking kode ${booking.bookingCode} (${booking.teamName}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WA Admin</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onCancelBooking(booking.bookingCode)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-red-50 hover:border-red-200 hover:text-red-700 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Batalkan</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
