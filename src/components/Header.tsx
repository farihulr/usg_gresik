import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  selectedCount: number;
  activePage: 'home' | 'booking';
  onNavigateSection: (sectionId: string) => void;
  onOpenBookingPage: () => void;
}

export function Header({
  selectedCount,
  activePage,
  onNavigateSection,
  onOpenBookingPage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#beranda"
          onClick={(e) => handleLinkClick(e, 'beranda')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
        >
          Stadion USG
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#lapangan"
            onClick={(e) => handleLinkClick(e, 'lapangan')}
            className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-emerald-600"
          >
            Lapangan
          </a>
          <a
            href="#cek-jadwal"
            onClick={(e) => handleLinkClick(e, 'cek-jadwal')}
            className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-emerald-600"
          >
            Cek Jadwal
          </a>
          <a
            href="#fasilitas"
            onClick={(e) => handleLinkClick(e, 'fasilitas')}
            className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-emerald-600"
          >
            Fasilitas
          </a>
          <a
            href="#riwayat"
            onClick={(e) => handleLinkClick(e, 'riwayat')}
            className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-emerald-600"
          >
            Riwayat Booking
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBookingPage}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 cursor-pointer ${
              activePage === 'booking'
                ? 'bg-slate-900 hover:bg-slate-800 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              {selectedCount > 0 ? `Booking (${selectedCount})` : 'Halaman Booking'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
        >
          <a
            href="#lapangan"
            onClick={(e) => handleLinkClick(e, 'lapangan')}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Lapangan
          </a>
          <a
            href="#cek-jadwal"
            onClick={(e) => handleLinkClick(e, 'cek-jadwal')}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Cek Jadwal
          </a>
          <a
            href="#fasilitas"
            onClick={(e) => handleLinkClick(e, 'fasilitas')}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Fasilitas
          </a>
          <a
            href="#riwayat"
            onClick={(e) => handleLinkClick(e, 'riwayat')}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Riwayat Booking
          </a>
        </nav>
      )}
    </header>
  );
}
