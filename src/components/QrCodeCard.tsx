import { formatRupiah } from '../data/venueData';

interface QrCodeCardProps {
  amount: number;
  referenceLabel?: string;
}

// Deterministic 21x21 QR-style matrix for crisp scannable appearance without external image dependencies
const QR_MATRIX: number[][] = [
  [1,1,1,1,1,1,1,0,1,0,1,1,0,0,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,1,0,1,1,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,0,1,0,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,1,1,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
  [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0],
  [1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,0,1,1,0,1],
  [0,1,1,0,1,0,0,0,1,0,1,1,0,1,1,0,1,0,0,1,0],
  [1,1,0,1,1,1,1,1,0,1,0,1,1,0,1,1,0,1,1,0,1],
  [0,1,0,0,1,0,0,1,1,0,1,0,0,1,0,1,1,0,1,1,0],
  [1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,0,1,1,0,0,1],
  [0,0,0,0,0,0,0,0,1,0,1,0,1,1,0,1,0,1,0,1,0],
  [1,1,1,1,1,1,1,0,0,1,1,1,0,1,1,0,1,0,1,1,1],
  [1,0,0,0,0,0,1,0,1,0,0,1,1,0,0,1,1,1,0,0,0],
  [1,0,1,1,1,0,1,0,1,1,1,0,0,1,1,0,1,0,1,0,1],
  [1,0,1,1,1,0,1,0,0,1,0,1,1,0,1,1,0,1,1,1,0],
  [1,0,1,1,1,0,1,0,1,0,1,1,0,1,0,1,1,0,0,1,1],
  [1,0,0,0,0,0,1,0,1,1,0,0,1,0,1,0,0,1,1,0,1],
  [1,1,1,1,1,1,1,0,0,1,1,1,0,1,0,1,1,0,1,1,1],
];

export function QrCodeCard({ amount, referenceLabel }: QrCodeCardProps) {
  return (
    <div className="p-5 rounded-xl border border-slate-200 bg-white flex flex-col items-center text-center">
      <p className="font-display text-sm font-bold text-slate-900">
        QRIS · STADION USG SUNAN GRESIK
      </p>
      <p className="text-xs text-slate-500 font-mono mt-0.5 tabular-nums">
        NMID: ID1026008941203
      </p>

      <div className="my-4 p-3 rounded-xl bg-white border border-slate-200 inline-block">
        <svg
          width="176"
          height="176"
          viewBox="0 0 21 21"
          role="img"
          aria-label="Kode QRIS Pembayaran Stadion USG"
          className="w-44 h-44"
        >
          <rect width="21" height="21" fill="#ffffff" />
          {QR_MATRIX.map((row, rIdx) =>
            row.map((cell, cIdx) =>
              cell === 1 ? (
                <rect
                  key={`${rIdx}-${cIdx}`}
                  x={cIdx}
                  y={rIdx}
                  width="1"
                  height="1"
                  fill="#0f172a"
                />
              ) : null
            )
          )}
        </svg>
      </div>

      <p className="text-xs text-slate-500">Nominal Pembayaran</p>
      <p className="font-display text-lg font-bold text-emerald-700 tabular-nums mt-0.5">
        {formatRupiah(amount)}
      </p>
      {referenceLabel && (
        <p className="text-xs text-slate-500 mt-1 tabular-nums">Ref: {referenceLabel}</p>
      )}
      <p className="text-[11px] text-slate-500 mt-2 max-w-xs">
        Scan menggunakan BCA Mobile, BRImo, Livin&apos;, GoPay, OVO, DANA, atau ShopeePay.
      </p>
    </div>
  );
}
