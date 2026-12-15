"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { IpadFrame } from "./IpadFrame";
import {
  AnalyticsScreen,
  CashierScreen,
  InventoryScreen,
  ShiftOutletScreen,
} from "./PosScreens";

interface FeatureSlide {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  highlights: string[];
  urlLabel: string;
  renderScreen: () => React.ReactNode;
}

const FEATURE_SLIDES: FeatureSlide[] = [
  {
    id: "kasir-cepat",
    tabLabel: "Kasir Cepat",
    title: "Kasir Cepat & Multi-Mode Pesanan",
    subtitle:
      "Layani pesanan Dine In, Take Away, dan Delivery dari satu layar kasir yang responsif dengan filter kategori instan.",
    highlights: [
      "Pencarian menu, kategori, dan SKU secara instan",
      "Mode Dine In, Take Away, & Delivery lengkap dengan nomor meja",
      "Keranjang aktif real-time dengan tombol Bayar Sekarang",
    ],
    urlLabel: "resikpos.app/kasir",
    renderScreen: () => <CashierScreen />,
  },
  {
    id: "riwayat-analitik",
    tabLabel: "Analitik Transaksi",
    title: "Riwayat & Analitik Transaksi Real-Time",
    subtitle:
      "Pantau omzet bersih, uang tunai laci, QRIS & VA, rata-rata nilai struk, hingga cetak ulang struk kapan saja.",
    highlights: [
      "Ringkasan 5 metrik utama: Omzet, Tunai, QRIS & VA, Rata-rata, Void",
      "Filter cepat berdasarkan periode, metode pembayaran, dan status",
      "Ekspor laporan ke Excel dan detail rincian item per struk",
    ],
    urlLabel: "resikpos.app/riwayat",
    renderScreen: () => <AnalyticsScreen />,
  },
  {
    id: "stok-resep",
    tabLabel: "Stok & Resep",
    title: "Manajemen Stok & Resep Otomatis",
    subtitle:
      "Hubungkan setiap menu dengan komposisi bahan bakunya agar stok terpotong otomatis setiap kali transaksi dibayar.",
    highlights: [
      "Status stok otomatis: Tersedia, Menipis, dan Habis",
      "Pemotongan bahan baku dapur berbasis resep tiap pesanan",
      "Mencegah kasir menjual item yang stoknya sudah kosong",
    ],
    urlLabel: "resikpos.app/inventori",
    renderScreen: () => <InventoryScreen />,
  },
  {
    id: "shift-outlet",
    tabLabel: "Shift & Multi-Outlet",
    title: "Kendali Shift & Multi-Outlet Terpusat",
    subtitle:
      "Awasi buka/tutup shift kasir dan bandingkan performa setiap cabang secara sinkron dari dashboard owner.",
    highlights: [
      "Monitoring kas awal, pemasukan tunai, dan rekonsiliasi Tutup Shift",
      "Sinkronisasi transaksi otomatis antar perangkat Android & Web",
      "Pantau seluruh cabang dalam satu tampilan terpusat",
    ],
    urlLabel: "resikpos.app/outlet",
    renderScreen: () => <ShiftOutletScreen />,
  },
];

/**
 * Interactive sliding carousel for #features featuring landscape iPad ResikPOS previews.
 */
export function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideContentRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const currentSlide = FEATURE_SLIDES[activeIndex];

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (!slideContentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        slideContentRef.current,
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.45, ease: "power3.out", clearProps: "transform" },
      );
    }, slideContentRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? FEATURE_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === FEATURE_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="features"
      className="scroll-mt-24 border-t border-[#003082]/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#003082]/10 bg-white px-3.5 py-1 text-xs font-bold tracking-wide text-[#003082]">
              <span className="h-2 w-2 rounded-full bg-[#0dcdb8]" />
              Fitur Unggulan
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Eksplorasi Layar Kerja <span className="text-[#003082]">Resik</span>
              <span className="text-[#0dcdb8]">POS</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Geser untuk melihat langsung antarmuka kasir, analitik transaksi, kontrol
              resep, hingga monitoring shift cabang dalam tampilan tablet.
            </p>
          </div>

          {/* Left / Right Navigation Arrows + Counter */}
          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="rounded-full border border-[#003082]/10 bg-white px-3.5 py-1.5 text-xs font-bold text-[#003082]">
              0{activeIndex + 1} / 0{FEATURE_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Fitur sebelumnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#003082]/15 bg-white text-[#003082] transition-all hover:border-[#003082] hover:bg-[#003082] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Fitur berikutnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#003082]/15 bg-white text-[#003082] transition-all hover:border-[#003082] hover:bg-[#003082] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Title Pill Tabs */}
        <div
          role="tablist"
          aria-label="Pilihan fitur ResikPOS"
          className="features-reveal mt-8 flex flex-wrap gap-2.5"
        >
          {FEATURE_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? "bg-[#003082] text-white shadow-md shadow-[#003082]/15"
                    : "border border-[#003082]/10 bg-white text-slate-600 hover:border-[#0dcdb8] hover:text-[#003082]"
                }`}
              >
                <span className={isActive ? "text-[#0dcdb8]" : "text-slate-400"}>
                  0{index + 1}.{" "}
                </span>
                {slide.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Carousel Card */}
        <div className="features-reveal mt-8 rounded-3xl border border-[#003082]/10 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div
            ref={slideContentRef}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left info */}
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0dcdb8]/15 px-3 py-1 text-xs font-bold text-[#003082]">
                Fitur 0{activeIndex + 1}
              </span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">
                {currentSlide.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {currentSlide.subtitle}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#003082]/10 pt-6">
                {currentSlide.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-600"
                  >
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0dcdb8]/20 text-[#003082]">
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        className="h-2.5 w-2.5"
                        aria-hidden="true"
                      >
                        <path d="M3 8l3.5 3.5L13 5" />
                      </svg>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right iPad landscape preview */}
            <div className="lg:col-span-8">
              <IpadFrame urlLabel={currentSlide.urlLabel}>
                {currentSlide.renderScreen()}
              </IpadFrame>
            </div>
          </div>

          {/* Slide Dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {FEATURE_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Pilih slide ${slide.tabLabel}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-8 bg-[#0dcdb8]"
                    : "w-2.5 bg-[#003082]/20 hover:bg-[#003082]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
