import {
  ArrowLeft,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Plus,
  QrCode,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import type { DateOption } from '../data/venueData';
import {
  BANK_ACCOUNTS,
  FIELDS,
  VENUE_INFO,
  buildWhatsAppUrl,
  formatRupiah,
} from '../data/venueData';
import type {
  BookingRecord,
  CustomerCategory,
  PaymentMethod,
  SelectedSlotItem,
  TimeSlot,
} from '../types/venue';
import { QrCodeCard } from './QrCodeCard';

interface BookingPageProps {
  dates: DateOption[];
  selectedDateISO: string;
  onSelectDate: (dateISO: string) => void;
  slotsForSelectedDate: TimeSlot[];
  selectedSlots: SelectedSlotItem[];
  onToggleSlot: (
    slot: TimeSlot,
    fieldName: string,
    category: SelectedSlotItem['category']
  ) => void;
  onRemoveSlot: (slotId: string) => void;
  customerCategory: CustomerCategory;
  onChangeCustomerCategory: (cat: CustomerCategory) => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  latestConfirmedBooking: BookingRecord | null;
  onResetConfirmed: () => void;
  onBackToSchedule: () => void;
  onGoToHistory: () => void;
}

interface PendingOrderDraft {
  draftCode: string;
  customerName: string;
  teamName: string;
  phone: string;
  email: string;
  nimOrNidn?: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  discountAmount: number;
  totalAmount: number;
  slots: SelectedSlotItem[];
}

export function formatPaymentMethodLabel(method: PaymentMethod): string {
  switch (method) {
    case 'bri':
      return 'Transfer Rekening BRI';
    case 'bca':
      return 'Transfer Rekening BCA';
    case 'qris':
      return 'QR Code (QRIS)';
    case 'loket':
      return 'Bayar di Loket Stadion USG';
  }
}

export function BookingPage({
  dates,
  selectedDateISO,
  onSelectDate,
  slotsForSelectedDate,
  selectedSlots,
  onToggleSlot,
  onRemoveSlot,
  customerCategory,
  onChangeCustomerCategory,
  onConfirmBooking,
  latestConfirmedBooking,
  onResetConfirmed,
  onBackToSchedule,
  onGoToHistory,
}: BookingPageProps) {
  const [quickFieldId, setQuickFieldId] = useState<string>(FIELDS[0].id);
  const [customerName, setCustomerName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [nimOrNidn, setNimOrNidn] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qris');
  const [formError, setFormError] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pendingOrder, setPendingOrder] = useState<PendingOrderDraft | null>(null);

  const discountRate = customerCategory === 'civitas' ? VENUE_INFO.civitasDiscountRate : 0;
  const baseTotal = selectedSlots.reduce((sum, s) => sum + s.basePrice, 0);
  const discountAmount = Math.round(baseTotal * discountRate);
  const totalAmount = baseTotal - discountAmount;

  const selectedIds = new Set(selectedSlots.map((s) => s.slotId));
  const activeQuickField = FIELDS.find((f) => f.id === quickFieldId) ?? FIELDS[0];
  const quickFieldAvailableSlots = slotsForSelectedDate.filter(
    (s) => s.fieldId === activeQuickField.id && s.status === 'available'
  );

  const handleCopyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Safe fallback
    }
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (selectedSlots.length === 0) {
      setFormError('Pilih minimal 1 jam jadwal lapangan terlebih dahulu.');
      return;
    }

    if (customerName.trim().length < 3) {
      setFormError('Masukkan nama lengkap pemesan minimal 3 karakter.');
      return;
    }

    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (!/^(\+62|62|0)8[1-9][0-9]{6,10}$/.test(cleanedPhone)) {
      setFormError('Masukkan nomor WhatsApp aktif Indonesia yang valid (contoh: 082231290386).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Masukkan alamat email yang valid untuk pengiriman e-tiket.');
      return;
    }

    if (customerCategory === 'civitas' && nimOrNidn.trim().length < 5) {
      setFormError('Masukkan NIM Mahasiswa atau NIDN Dosen/Staf Universitas Sunan Gresik.');
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setPendingOrder({
      draftCode: `USG-${randomCode}`,
      customerName: customerName.trim(),
      teamName: teamName.trim() || customerName.trim(),
      phone: cleanedPhone,
      email: email.trim(),
      nimOrNidn: customerCategory === 'civitas' ? nimOrNidn.trim() : undefined,
      notes: notes.trim() || undefined,
      paymentMethod,
      discountAmount,
      totalAmount,
      slots: [...selectedSlots].sort((a, b) => a.hour - b.hour),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalizeBooking = () => {
    if (!pendingOrder) return;

    const newBooking: BookingRecord = {
      bookingCode: pendingOrder.draftCode,
      createdAt: new Date().toISOString(),
      customerName: pendingOrder.customerName,
      teamName: pendingOrder.teamName,
      phone: pendingOrder.phone,
      email: pendingOrder.email,
      customerCategory,
      nimOrNidn: pendingOrder.nimOrNidn,
      paymentMethod: pendingOrder.paymentMethod,
      notes: pendingOrder.notes,
      discountAmount: pendingOrder.discountAmount,
      totalAmount: pendingOrder.totalAmount,
      slots: pendingOrder.slots,
    };

    onConfirmBooking(newBooking);
    setPendingOrder(null);
    setCustomerName('');
    setTeamName('');
    setPhone('');
    setEmail('');
    setNimOrNidn('');
    setNotes('');
  };

  const currentStep = latestConfirmedBooking ? 3 : pendingOrder ? 2 : 1;

  // Step 3: Confirmed E-Ticket View
  if (latestConfirmedBooking) {
    const slotSummaryText = latestConfirmedBooking.slots
      .map((s) => `- ${s.fieldName} (${s.dateISO}, ${s.label} WIB)`)
      .join('\n');
    const waConfirmUrl = buildWhatsAppUrl(
      `Halo Admin Stadion USG, saya telah menyelesaikan pembayaran reservasi lapangan:\nKode Booking: ${latestConfirmedBooking.bookingCode}\nPemesan: ${latestConfirmedBooking.customerName} (${latestConfirmedBooking.teamName})\nMetode Bayar: ${formatPaymentMethodLabel(latestConfirmedBooking.paymentMethod)}\nJadwal:\n${slotSummaryText}\nTotal: ${formatRupiah(latestConfirmedBooking.totalAmount)}`
    );

    return (
      <section className="py-8 sm:py-12 bg-slate-50 min-h-[75vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stepper */}
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>1. Isi Data</span>
            <span aria-hidden="true">→</span>
            <span>2. Pembayaran BRI/BCA/QRIS</span>
            <span aria-hidden="true">→</span>
            <span className="text-emerald-700">3. E-Tiket Terbit</span>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h1 className="font-display text-lg sm:text-xl font-bold text-emerald-950">
                    Reservasi &amp; E-Tiket Stadion USG Diterbitkan
                  </h1>
                  <p className="text-sm text-emerald-900 mt-1">
                    Jadwal Anda telah terkunci otomatis pada kalender ketersediaan Stadion USG.
                    Simpan kode booking untuk ditunjukkan saat tiba di lapangan.
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-emerald-800">Kode Booking Anda</p>
                  <p className="font-mono text-2xl font-bold text-emerald-950 tabular-nums">
                    {latestConfirmedBooking.bookingCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(latestConfirmedBooking.bookingCode, 'booking-code')
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-emerald-300 text-xs sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer min-h-[40px]"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{copiedKey === 'booking-code' ? 'Kode Tersalin' : 'Salin Kode'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-5 space-y-4 text-sm">
              <h2 className="font-display text-base font-bold text-slate-900">
                Detail Pemesanan
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Pemesan / Tim</p>
                  <p className="font-semibold text-slate-900">
                    {latestConfirmedBooking.customerName} ({latestConfirmedBooking.teamName})
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">No. WhatsApp Pemesan</p>
                  <p className="font-semibold text-slate-900 tabular-nums">
                    {latestConfirmedBooking.phone}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Kategori Tarif</p>
                  <p className="font-semibold text-slate-900">
                    {latestConfirmedBooking.customerCategory === 'civitas'
                      ? `Civitas USG (${latestConfirmedBooking.nimOrNidn})`
                      : 'Umum / Komunitas'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Metode Pembayaran</p>
                  <p className="font-semibold text-slate-900">
                    {formatPaymentMethodLabel(latestConfirmedBooking.paymentMethod)}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-2">
                <p className="text-xs font-semibold text-slate-500">Jadwal Lapangan Terpesan</p>
                {latestConfirmedBooking.slots.map((slot) => (
                  <div
                    key={slot.slotId}
                    className="flex items-center justify-between gap-2 text-xs sm:text-sm"
                  >
                    <span className="text-slate-800">
                      {slot.fieldName} · {slot.dateISO} ({slot.label} WIB)
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                      {formatRupiah(slot.basePrice)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between font-display font-bold text-base">
                <span>Total Pembayaran</span>
                <span className="text-emerald-700 tabular-nums">
                  {formatRupiah(latestConfirmedBooking.totalAmount)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={waConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Kirim Bukti ke WA Admin ({VENUE_INFO.whatsapp})</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onResetConfirmed();
                  onGoToHistory();
                }}
                className="px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold min-h-[44px] cursor-pointer"
              >
                Cek di Riwayat Booking
              </button>

              <button
                type="button"
                onClick={() => {
                  onResetConfirmed();
                  onBackToSchedule();
                }}
                className="px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold min-h-[44px] cursor-pointer"
              >
                Cek Jadwal Lain
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Step 2: Dedicated Payment Screen (BRI, BCA, QRIS, or Loket)
  if (pendingOrder) {
    const slotListWa = pendingOrder.slots
      .map((s) => `- ${s.fieldName} (${s.dateISO}, ${s.label} WIB)`)
      .join('\n');
    const waProofUrl = buildWhatsAppUrl(
      `Halo Admin Stadion USG, saya mau konfirmasi pembayaran booking:\nKode: ${pendingOrder.draftCode}\nPemesan: ${pendingOrder.customerName} (${pendingOrder.teamName})\nMetode: ${formatPaymentMethodLabel(pendingOrder.paymentMethod)}\nNominal: ${formatRupiah(pendingOrder.totalAmount)}\nJadwal:\n${slotListWa}`
    );

    return (
      <section className="py-8 sm:py-12 bg-slate-50 min-h-[80vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={() => setPendingOrder(null)}
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali Ubah Data Pemesan</span>
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span>1. Isi Data</span>
              <span aria-hidden="true">→</span>
              <span className="text-emerald-700">2. Pembayaran BRI/BCA/QRIS</span>
              <span aria-hidden="true">→</span>
              <span>3. E-Tiket</span>
            </div>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Pembayaran Reservasi Stadion USG
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Silakan transfer sesuai nominal ke rekening BRI / BCA atau scan QRIS di bawah ini, lalu
            konfirmasi untuk mengunci jadwal lapangan.
          </p>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Payment Channel Panel */}
            <div className="lg:col-span-7 space-y-5">
              {/* Switch channel right on payment page */}
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <p className="text-xs font-semibold text-slate-600 mb-3">
                  Pilih / Ganti Kanal Pembayaran
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'bri' as const, label: 'Rekening BRI' },
                    { id: 'bca' as const, label: 'Rekening BCA' },
                    { id: 'qris' as const, label: 'QR Code (QRIS)' },
                    { id: 'loket' as const, label: 'Bayar di Loket' },
                  ].map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() =>
                        setPendingOrder((prev) =>
                          prev ? { ...prev, paymentMethod: ch.id } : null
                        )
                      }
                      className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer min-h-[42px] ${
                        pendingOrder.paymentMethod === ch.id
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Exact Payment Instruction */}
              {pendingOrder.paymentMethod === 'bri' && (
                <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Building2 className="w-5 h-5 text-blue-700" aria-hidden="true" />
                      <div>
                        <h2 className="font-display text-base font-bold text-slate-900">
                          {BANK_ACCOUNTS.bri.bankName}
                        </h2>
                        <p className="text-xs text-slate-500">{BANK_ACCOUNTS.bri.branch}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">Transfer Bank</span>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">Nomor Rekening BRI</p>
                      <p className="font-mono text-lg sm:text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                        {BANK_ACCOUNTS.bri.accountNumber}
                      </p>
                      <p className="text-xs font-medium text-slate-700 mt-1">
                        a.n. {BANK_ACCOUNTS.bri.accountHolder}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(BANK_ACCOUNTS.bri.accountNumberClean, 'bri-rek')
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer min-h-[40px]"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copiedKey === 'bri-rek' ? 'Tersalin' : 'Salin No. Rek'}</span>
                    </button>
                  </div>
                </div>
              )}

              {pendingOrder.paymentMethod === 'bca' && (
                <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Building2 className="w-5 h-5 text-sky-700" aria-hidden="true" />
                      <div>
                        <h2 className="font-display text-base font-bold text-slate-900">
                          {BANK_ACCOUNTS.bca.bankName}
                        </h2>
                        <p className="text-xs text-slate-500">{BANK_ACCOUNTS.bca.branch}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">Transfer Bank</span>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">Nomor Rekening BCA</p>
                      <p className="font-mono text-lg sm:text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                        {BANK_ACCOUNTS.bca.accountNumber}
                      </p>
                      <p className="text-xs font-medium text-slate-700 mt-1">
                        a.n. {BANK_ACCOUNTS.bca.accountHolder}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(BANK_ACCOUNTS.bca.accountNumberClean, 'bca-rek')
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer min-h-[40px]"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copiedKey === 'bca-rek' ? 'Tersalin' : 'Salin No. Rek'}</span>
                    </button>
                  </div>
                </div>
              )}

              {pendingOrder.paymentMethod === 'qris' && (
                <QrCodeCard
                  amount={pendingOrder.totalAmount}
                  referenceLabel={pendingOrder.draftCode}
                />
              )}

              {pendingOrder.paymentMethod === 'loket' && (
                <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-3">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Pembayaran di Loket Pengelola Stadion USG
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Tunjukkan kode reservasi{' '}
                    <span className="font-mono font-bold text-slate-900">
                      {pendingOrder.draftCode}
                    </span>{' '}
                    di loket pengelola Stadion USG maksimal 60 menit sebelum jam main dimulai.
                  </p>
                </div>
              )}

              {/* Nominal Box */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">Total yang Harus Dibayar</p>
                  <p className="font-display text-2xl font-bold text-emerald-700 tabular-nums">
                    {formatRupiah(pendingOrder.totalAmount)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText(String(pendingOrder.totalAmount), 'nominal')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer min-h-[40px]"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copiedKey === 'nominal' ? 'Tersalin' : 'Salin Nominal'}</span>
                </button>
              </div>
            </div>

            {/* Right Summary + Final Confirmation CTA */}
            <aside className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-4">
              <div className="pb-3 border-b border-slate-200">
                <p className="text-xs text-slate-500">Calon Kode Booking</p>
                <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {pendingOrder.draftCode}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {pendingOrder.customerName} ({pendingOrder.teamName}) · {pendingOrder.phone}
                </p>
              </div>

              <div className="space-y-2 text-xs sm:text-sm">
                <p className="text-xs font-semibold text-slate-500">Jadwal Dipilih</p>
                {pendingOrder.slots.map((slot) => (
                  <div key={slot.slotId} className="flex items-center justify-between gap-2">
                    <span className="text-slate-700">
                      {slot.fieldName} · {slot.dateISO} ({slot.label})
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                      {formatRupiah(slot.basePrice)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-3">
                <button
                  type="button"
                  onClick={handleFinalizeBooking}
                  className="w-full py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer min-h-[48px]"
                >
                  Konfirmasi Pembayaran &amp; Terbitkan E-Tiket
                </button>

                <a
                  href={waProofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kirim Bukti ke WA {VENUE_INFO.whatsapp}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    );
  }

  // Step 1: Data Pengisian & Pemilihan Metode Pembayaran
  return (
    <section className="py-8 sm:py-12 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <button
                type="button"
                onClick={onBackToSchedule}
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Cek Jadwal</span>
              </button>
              <span className="text-slate-300" aria-hidden="true">
                |
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span className={currentStep === 1 ? 'text-emerald-700' : ''}>1. Isi Data</span>
                <span aria-hidden="true">→</span>
                <span>2. Pembayaran BRI/BCA/QRIS</span>
                <span aria-hidden="true">→</span>
                <span>3. E-Tiket</span>
              </div>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Pengisian Data &amp; Pembayaran Booking
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Lengkapi data tim Anda dan pilih metode pembayaran rekening BRI, BCA, atau QR Code
              (QRIS).
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Halo Admin Stadion USG, saya sedang di halaman pengisian data booking dan ingin konsultasi jadwal.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Tanya Admin WA {VENUE_INFO.whatsapp}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Quick Slot Picker + Data Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Pilih atau Tambah Jam Tersedia
                  </h2>
                  <p className="text-xs text-slate-500">
                    Klik jam tersedia untuk dimasukkan ke daftar booking Anda.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <select
                    aria-label="Pilih tanggal pada halaman booking"
                    value={selectedDateISO}
                    onChange={(e) => onSelectDate(e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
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

              <div className="flex overflow-x-auto gap-2 pb-2 mb-4">
                {FIELDS.map((field) => (
                  <button
                    key={field.id}
                    type="button"
                    onClick={() => setQuickFieldId(field.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] ${
                      activeQuickField.id === field.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {field.shortName}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {quickFieldAvailableSlots.map((slot) => {
                  const isSelected = selectedIds.has(slot.id);
                  const effective = Math.round(slot.price * (1 - discountRate));

                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() =>
                        onToggleSlot(slot, activeQuickField.name, activeQuickField.category)
                      }
                      className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer min-h-[68px] flex flex-col justify-between ${
                        isSelected
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : 'bg-slate-50 border-slate-200 hover:border-emerald-500 text-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-xs font-semibold tabular-nums">
                          {slot.label}
                        </span>
                        {isSelected ? (
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Plus
                            className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isSelected ? 'text-emerald-100' : 'text-slate-700'
                        }`}
                      >
                        {formatRupiah(effective)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form
              id="booking-page-form"
              onSubmit={handleProceedToPayment}
              className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-6"
            >
              <h2 className="font-display text-lg font-bold text-slate-900">
                Data Pemesan &amp; Pilihan Pembayaran
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Kategori Penyewa
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onChangeCustomerCategory('umum')}
                    className={`p-3.5 rounded-lg border text-left text-sm transition-colors cursor-pointer min-h-[44px] ${
                      customerCategory === 'umum'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-semibold">Umum / Komunitas</p>
                    <p className="text-xs text-slate-500 mt-0.5">Tarif standar venue</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeCustomerCategory('civitas')}
                    className={`p-3.5 rounded-lg border text-left text-sm transition-colors cursor-pointer min-h-[44px] ${
                      customerCategory === 'civitas'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-semibold">Civitas USG (-20%)</p>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      Khusus Mahasiswa, Dosen &amp; Staf USG
                    </p>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="bp-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nama Pemesan *
                  </label>
                  <input
                    id="bp-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Ahmad Fauzi"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bp-team"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nama Tim / Instansi
                  </label>
                  <input
                    id="bp-team"
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="Contoh: Sidayu FC"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              {customerCategory === 'civitas' && (
                <div>
                  <label
                    htmlFor="bp-nim"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    NIM Mahasiswa / NIDN Dosen USG *
                  </label>
                  <input
                    id="bp-nim"
                    type="text"
                    required
                    value={nimOrNidn}
                    onChange={(e) => setNimOrNidn(e.target.value)}
                    placeholder="Contoh: 20241020045"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="bp-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    No. WhatsApp Aktif *
                  </label>
                  <input
                    id="bp-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="082231290386"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bp-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email E-Tiket *
                  </label>
                  <input
                    id="bp-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bp-notes"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Catatan Tambahan (Opsional)
                </label>
                <input
                  id="bp-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: pinjam rompi latihan atau request wasit"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="pt-4 border-t border-slate-200">
                <label className="block text-xs font-semibold text-slate-700 mb-2.5">
                  Metode Pembayaran (BRI · BCA · QR Code)
                </label>
                <div className="space-y-2.5">
                  {[
                    {
                      id: 'bri' as const,
                      title: 'Transfer Rekening Bank BRI',
                      desc: `No. Rek ${BANK_ACCOUNTS.bri.accountNumber} · a.n. ${BANK_ACCOUNTS.bri.accountHolder}`,
                      icon: Building2,
                    },
                    {
                      id: 'bca' as const,
                      title: 'Transfer Rekening Bank BCA',
                      desc: `No. Rek ${BANK_ACCOUNTS.bca.accountNumber} · a.n. ${BANK_ACCOUNTS.bca.accountHolder}`,
                      icon: Building2,
                    },
                    {
                      id: 'qris' as const,
                      title: 'QR Code (QRIS Instan)',
                      desc: 'Scan QR dari BCA Mobile, BRImo, DANA, GoPay, OVO, ShopeePay',
                      icon: QrCode,
                    },
                    {
                      id: 'loket' as const,
                      title: 'Bayar di Loket Pengelola Stadion USG',
                      desc: 'Pelunasan langsung di kampus maksimal 1 jam sebelum kick-off',
                      icon: Building2,
                    },
                  ].map((method) => {
                    const Icon = method.icon;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                          paymentMethod === method.id
                            ? 'border-emerald-600 bg-emerald-50/60'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={() => setPaymentMethod(method.id)}
                          className="mt-1 accent-emerald-600"
                        />
                        <Icon
                          className="w-4 h-4 text-emerald-700 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{method.title}</p>
                          <p className="text-xs text-slate-500">{method.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800"
                >
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="w-full lg:hidden py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer min-h-[48px]"
              >
                Lanjut ke Pembayaran · {formatRupiah(totalAmount)}
              </button>
            </form>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Ringkasan Pesanan
              </h2>
              <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                {selectedSlots.length} Jam Dipilih
              </span>
            </div>

            {selectedSlots.length === 0 ? (
              <div className="py-6 text-center text-sm text-slate-500">
                Belum ada jam yang dipilih. Klik slot waktu tersedia di panel sebelah untuk
                memulai booking.
              </div>
            ) : (
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {selectedSlots.map((item) => {
                  const effective = Math.round(item.basePrice * (1 - discountRate));
                  return (
                    <div
                      key={item.slotId}
                      className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {item.fieldName}
                        </p>
                        <p className="text-xs text-slate-600 tabular-nums">
                          {item.dateISO} · {item.label} WIB
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          {formatRupiah(effective)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveSlot(item.slotId)}
                          aria-label={`Hapus slot ${item.label}`}
                          className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span>Subtotal ({selectedSlots.length} jam)</span>
                <span className="tabular-nums">{formatRupiah(baseTotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-emerald-700">
                  <span>Diskon Civitas USG (20%)</span>
                  <span className="tabular-nums">-{formatRupiah(discountAmount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between font-display font-bold text-lg text-slate-900 pt-2 border-t border-slate-100">
                <span>Total Pembayaran</span>
                <span className="text-emerald-700 tabular-nums">{formatRupiah(totalAmount)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="booking-page-form"
              className="w-full py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer min-h-[48px]"
            >
              Lanjut ke Pembayaran (BRI / BCA / QRIS)
            </button>

            <p className="text-xs text-slate-500 text-center">
              Butuh booking turnamen/rutin bulanan?{' '}
              <a
                href={buildWhatsAppUrl(
                  'Halo Admin Stadion USG, saya ingin tanya paket sewa rutin/turnamen.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-semibold underline"
              >
                Hubungi WhatsApp {VENUE_INFO.whatsapp}
              </a>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
