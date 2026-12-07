import { Calendar as CalendarIcon, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  DAY_NAMES_ID,
  FULL_MONTH_NAMES_ID,
  formatDateISO,
  getDateOptionFromISO,
  parseDateISO,
} from '../data/venueData';

interface CalendarGridProps {
  selectedDateISO: string;
  onSelectDate: (dateISO: string) => void;
  availableCountByDate?: Record<string, number>;
  compact?: boolean;
}

export function CalendarGrid({
  selectedDateISO,
  onSelectDate,
  availableCountByDate,
  compact = false,
}: CalendarGridProps) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const todayISO = useMemo(() => formatDateISO(today), [today]);

  const maxDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(today.getDate() + 90);
    return d;
  }, [today]);

  const initialMonthDate = useMemo(() => parseDateISO(selectedDateISO), [selectedDateISO]);
  const [viewYear, setViewYear] = useState<number>(initialMonthDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(initialMonthDate.getMonth());

  useEffect(() => {
    const selected = parseDateISO(selectedDateISO);
    setViewYear(selected.getFullYear());
    setViewMonth(selected.getMonth());
  }, [selectedDateISO]);

  const canGoPrev =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const canGoNext =
    viewYear < maxDate.getFullYear() ||
    (viewYear === maxDate.getFullYear() && viewMonth < maxDate.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (!canGoNext) return;
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDayOfMonth.getDay(); // 0 = Min
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const list: Array<{
      key: string;
      dateISO: string;
      dayNum: number;
      isPast: boolean;
      isTooFar: boolean;
      isToday: boolean;
    } | null> = [];

    for (let i = 0; i < startWeekday; i++) {
      list.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(viewYear, viewMonth, day);
      cellDate.setHours(0, 0, 0, 0);
      const dateISO = formatDateISO(cellDate);
      list.push({
        key: dateISO,
        dateISO,
        dayNum: day,
        isPast: cellDate < today,
        isTooFar: cellDate > maxDate,
        isToday: dateISO === todayISO,
      });
    }

    return list;
  }, [viewYear, viewMonth, today, todayISO, maxDate]);

  return (
    <div className="w-full">
      {/* Month Navigation Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <button
          type="button"
          onClick={handlePrevMonth}
          disabled={!canGoPrev}
          aria-label="Bulan sebelumnya"
          className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <p className="font-display text-sm sm:text-base font-bold text-slate-900">
          {FULL_MONTH_NAMES_ID[viewMonth]} {viewYear}
        </p>

        <button
          type="button"
          onClick={handleNextMonth}
          disabled={!canGoNext}
          aria-label="Bulan berikutnya"
          className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Day-of-week column headers */}
      <div className="grid grid-cols-7 gap-1 mb-1.5">
        {DAY_NAMES_ID.map((dayName, idx) => (
          <div
            key={dayName}
            className={`text-center text-[11px] font-semibold py-1 ${
              idx === 0 ? 'text-red-600' : 'text-slate-500'
            }`}
          >
            {dayName}
          </div>
        ))}
      </div>

      {/* Calendar Date Grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, idx) => {
          if (!cell) {
            return <div key={`empty-${idx}`} aria-hidden="true" />;
          }

          const isDisabled = cell.isPast || cell.isTooFar;
          const isSelected = cell.dateISO === selectedDateISO;
          const availCount = availableCountByDate?.[cell.dateISO];

          return (
            <button
              key={cell.key}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelectDate(cell.dateISO)}
              aria-label={getDateOptionFromISO(cell.dateISO).fullLabel}
              aria-pressed={isSelected}
              className={`rounded-lg flex flex-col items-center justify-center transition-colors tabular-nums ${
                compact ? 'h-10' : 'min-h-[46px] sm:min-h-[50px] py-1'
              } ${
                isDisabled
                  ? 'text-slate-300 cursor-not-allowed bg-transparent'
                  : isSelected
                    ? 'bg-emerald-600 text-white font-bold cursor-pointer'
                    : cell.isToday
                      ? 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-600 font-semibold hover:bg-emerald-100 cursor-pointer'
                      : 'bg-white text-slate-900 hover:bg-slate-100 border border-slate-100 cursor-pointer'
              }`}
            >
              <span className="text-xs sm:text-sm leading-none">{cell.dayNum}</span>
              {!compact && !isDisabled && typeof availCount === 'number' && (
                <span
                  className={`mt-1 text-[10px] leading-none font-medium ${
                    isSelected ? 'text-emerald-100' : 'text-emerald-700'
                  }`}
                >
                  {availCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface CalendarPopoverProps {
  id?: string;
  selectedDateISO: string;
  onSelectDate: (dateISO: string) => void;
  buttonClassName?: string;
  align?: 'left' | 'right';
}

export function CalendarPopover({
  id,
  selectedDateISO,
  onSelectDate,
  buttonClassName = '',
  align = 'left',
}: CalendarPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const dateInfo = getDateOptionFromISO(selectedDateISO);
  const displayLabel =
    dateInfo.relativeLabel === 'Hari Ini' || dateInfo.relativeLabel === 'Besok'
      ? `${dateInfo.relativeLabel}, ${dateInfo.dateNumber} ${dateInfo.monthShort}`
      : dateInfo.fullLabel;

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`w-full h-11 px-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 flex items-center justify-between gap-2 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer ${buttonClassName}`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <CalendarIcon className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span className="truncate font-medium">{displayLabel}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Pilih tanggal pada kalender"
          className={`absolute z-50 mt-2 w-[300px] sm:w-[320px] p-4 rounded-xl bg-white border border-slate-200 shadow-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <CalendarGrid
            selectedDateISO={selectedDateISO}
            onSelectDate={(dateISO) => {
              onSelectDate(dateISO);
              setOpen(false);
            }}
            compact
          />
        </div>
      )}
    </div>
  );
}
