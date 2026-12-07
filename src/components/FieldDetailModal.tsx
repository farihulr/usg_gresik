import { Check, X } from 'lucide-react';
import { formatRupiah } from '../data/venueData';
import type { FieldSpec } from '../types/venue';

interface FieldDetailModalProps {
  field: FieldSpec | null;
  onClose: () => void;
  onCheckSchedule: (fieldId: string) => void;
}

export function FieldDetailModal({ field, onClose, onCheckSchedule }: FieldDetailModalProps) {
  if (!field) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-field-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-emerald-700">
              {field.category} · {field.format}
            </p>
            <h3 id="modal-field-title" className="font-display text-lg font-bold text-slate-900">
              {field.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail lapangan"
            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={field.image}
              alt={field.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{field.description}</p>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-200 text-sm">
            <div>
              <p className="text-xs text-slate-500">Dimensi Lapangan</p>
              <p className="font-semibold text-slate-900 tabular-nums">{field.dimensions}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Jenis Permukaan</p>
              <p className="font-semibold text-slate-900">{field.surface}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Pencahayaan</p>
              <p className="font-semibold text-slate-900">{field.lighting}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Kapasitas Penonton</p>
              <p className="font-semibold text-slate-900">{field.capacity}</p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
              Daftar Tarif Sewa per Jam
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500">Sesi Pagi &amp; Siang (06:00 – 15:00)</p>
                <p className="mt-1 font-display font-bold text-slate-900 tabular-nums">
                  {formatRupiah(field.regularPrice)} / jam
                </p>
                <p className="mt-0.5 text-xs text-emerald-700 tabular-nums">
                  Civitas USG: {formatRupiah(Math.round(field.regularPrice * 0.8))} / jam
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500">Sesi Sore &amp; Malam (15:00 – 23:00)</p>
                <p className="mt-1 font-display font-bold text-slate-900 tabular-nums">
                  {formatRupiah(field.primePrice)} / jam
                </p>
                <p className="mt-0.5 text-xs text-emerald-700 tabular-nums">
                  Civitas USG: {formatRupiah(Math.round(field.primePrice * 0.8))} / jam
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 mb-2.5">
              Fasilitas Termasuk dalam Sewa
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
              {field.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => {
              onCheckSchedule(field.id);
              onClose();
            }}
            className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
          >
            Lihat Jadwal Lapangan Ini
          </button>
        </div>
      </div>
    </div>
  );
}
