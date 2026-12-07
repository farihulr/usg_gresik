import { ArrowRight, Info, Layers } from 'lucide-react';
import { useState } from 'react';
import { FIELDS, formatRupiah } from '../data/venueData';
import type { FieldSpec } from '../types/venue';

interface FieldShowcaseProps {
  availabilityCountByField: Record<string, number>;
  onSelectFieldSchedule: (fieldId: string) => void;
  onInspectField: (field: FieldSpec) => void;
}

export function FieldShowcase({
  availabilityCountByField,
  onSelectFieldSchedule,
  onInspectField,
}: FieldShowcaseProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="lapangan" className="py-12 lg:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Pilihan Lapangan Stadion USG
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
              Empat lapangan terawat untuk latihan tim, sparing komunitas, turnamen antar fakultas,
              hingga pertandingan resmi di Kabupaten Gresik.
            </p>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
            Harga mulai dari {formatRupiah(150000)} / jam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {FIELDS.map((field) => {
            const availToday = availabilityCountByField[field.id] ?? 0;
            const imgFailed = failedImages[field.id];

            return (
              <article
                key={field.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* 4:3 Image Container with Fallback */}
                <div className="relative aspect-[4/3] w-full bg-slate-200 overflow-hidden">
                  {!imgFailed ? (
                    <img
                      src={field.image}
                      alt={`${field.name} — ${field.surface}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [field.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-900 to-slate-800 text-white p-6 text-center">
                      <Layers className="w-8 h-8 text-emerald-300 mb-2" />
                      <p className="font-display font-semibold text-base">{field.name}</p>
                      <p className="text-xs text-slate-300 mt-1">{field.surface}</p>
                    </div>
                  )}
                </div>

                {/* Card Body: Clean Unboxed Metadata & Single-Level Structure */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="text-emerald-700 font-semibold">{field.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{field.format}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{field.dimensions}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-slate-900">
                    {field.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {field.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                    <span>Permukaan: {field.surface}</span>
                    <span aria-hidden="true">·</span>
                    <span>{field.lighting}</span>
                  </div>

                  <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">Tarif per jam</p>
                      <p className="font-display text-base sm:text-lg font-bold text-slate-900 tabular-nums">
                        {formatRupiah(field.regularPrice)}
                        <span className="text-xs font-normal text-slate-500">
                          {' '}
                          – {formatRupiah(field.primePrice)}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectField(field)}
                        aria-label={`Detail spesifikasi ${field.name}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-medium transition-colors min-h-[40px] whitespace-nowrap cursor-pointer"
                      >
                        <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Spesifikasi</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectFieldSchedule(field.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors min-h-[40px] whitespace-nowrap cursor-pointer"
                      >
                        <span className="tabular-nums">Cek Jadwal ({availToday})</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
