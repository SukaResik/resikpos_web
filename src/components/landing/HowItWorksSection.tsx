"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { IpadFrame } from "./IpadFrame";

type FlowTabKey = "cashier" | "management";

interface FlowStep {
  stepNumber: string;
  title: string;
  detail: string;
  badge: string;
  previewTitle: string;
  previewSummary: string;
  metrics: { label: string; value: string; accent?: boolean }[];
}

interface FlowConfig {
  label: string;
  urlLabel: string;
  steps: FlowStep[];
}

interface HowItWorksSectionProps {
  /**
   * Optional MP4 paths under public/videos/ (e.g. "/videos/kasir-demo.mp4")
   * to override the interactive GSAP video simulation when provided.
   */
  videoSources?: Partial<Record<FlowTabKey, string>>;
}

const FLOWS: Record<FlowTabKey, FlowConfig> = {
  cashier: {
    label: "Alur Kerja Kasir",
    urlLabel: "resikpos.app/demo-kasir",
    steps: [
      {
        stepNumber: "01",
        title: "Pilih Produk",
        detail:
          "Kasir memilih menu dari kategori Coffee, Non-Coffee, Signature, atau mencari via SKU.",
        badge: "Langkah 1 • Input Pesanan",
        previewTitle: "Creamy Matcha Latte & French Fries Crispy dipilih",
        previewSummary: "2 item masuk ke panel Pesanan Aktif secara instan.",
        metrics: [
          { label: "Menu Terpilih", value: "2 Item" },
          { label: "Subtotal", value: "Rp 34.000", accent: true },
          { label: "Cek Stok", value: "Tersedia" },
        ],
      },
      {
        stepNumber: "02",
        title: "Atur Mode Dine In / Take Away",
        detail:
          "Pilih mode layanan Dine In, Take Away, atau Delivery dan isi nomor meja bila diperlukan.",
        badge: "Langkah 2 • Mode Layanan",
        previewTitle: "Mode Pesanan: Dine In • Meja 04",
        previewSummary: "Catatan dapur dan nomor meja otomatis tercatat di pesanan aktif.",
        metrics: [
          { label: "Mode", value: "Dine In" },
          { label: "Nomor Meja", value: "Meja #04", accent: true },
          { label: "Antrean", value: "Shift #1" },
        ],
      },
      {
        stepNumber: "03",
        title: "Pembayaran Tunai / QRIS",
        detail:
          "Klik Bayar Sekarang dan terima pembayaran Tunai, QRIS, maupun Virtual Account.",
        badge: "Langkah 3 • Checkout",
        previewTitle: "Verifikasi Pembayaran QRIS Sukses",
        previewSummary: "Status transaksi langsung berubah menjadi Lunas dalam hitungan detik.",
        metrics: [
          { label: "Metode", value: "QRIS Dinamis" },
          { label: "Total Tagihan", value: "Rp 34.000", accent: true },
          { label: "Status", value: "Berhasil" },
        ],
      },
      {
        stepNumber: "04",
        title: "Struk Tercetak & Stok Otomatis Berkurang",
        detail:
          "Struk dicetak ke printer thermal dan bahan baku resep otomatis berkurang di inventori.",
        badge: "Langkah 4 • Selesai",
        previewTitle: "Struk #RSP-1797195694036 Tercetak",
        previewSummary: "Stok Matcha Latte (42 → 41) & French Fries (23 → 22) diperbarui.",
        metrics: [
          { label: "Nomor Struk", value: "#RSP-036" },
          { label: "Stok Matcha", value: "-1 Porsi", accent: true },
          { label: "Sinkronisasi", value: "Cloud OK" },
        ],
      },
    ],
  },
  management: {
    label: "Alur Sistem Manajemen",
    urlLabel: "resikpos.app/demo-manajemen",
    steps: [
      {
        stepNumber: "01",
        title: "Input Menu & Resep Bahan Baku",
        detail:
          "Owner mengatur katalog menu, varian harga, dan komposisi bahan baku per porsi.",
        badge: "Langkah 1 • Setup Katalog",
        previewTitle: "Resep Menu Tersimpan ke Sistem",
        previewSummary: "Setiap penjualan menu otomatis terhubung ke stok bahan dapur.",
        metrics: [
          { label: "Menu Aktif", value: "48 SKU" },
          { label: "Resep Terkait", value: "100%", accent: true },
          { label: "Outlet", value: "Terpusat" },
        ],
      },
      {
        stepNumber: "02",
        title: "Pantau Stok Masuk / Keluar",
        detail:
          "Lihat pergerakan stok real-time dari penjualan kasir dan catat restock bahan baku.",
        badge: "Langkah 2 • Kontrol Inventori",
        previewTitle: "Notifikasi Stok Menipis Terdeteksi",
        previewSummary: "Sistem memberi peringatan dini sebelum bahan utama benar-benar habis.",
        metrics: [
          { label: "Mutasi Hari Ini", value: "64 Log" },
          { label: "Stok Menipis", value: "3 Item", accent: true },
          { label: "Akurasi", value: "Real-Time" },
        ],
      },
      {
        stepNumber: "03",
        title: "Cek Analitik Omzet Real-Time",
        detail:
          "Pantau Omzet Bersih, Tunai, QRIS & VA, dan Rata-rata Nilai Struk langsung dari browser.",
        badge: "Langkah 3 • Analitik",
        previewTitle: "Omzet Bersih Hari Ini: Rp 682.000",
        previewSummary: "7 transaksi sukses tercatat rapi dan siap diekspor ke Excel.",
        metrics: [
          { label: "Tunai", value: "Rp 363.000" },
          { label: "QRIS & VA", value: "Rp 319.000", accent: true },
          { label: "Void", value: "0 Struk" },
        ],
      },
      {
        stepNumber: "04",
        title: "Laporan Shift & Multi-Cabang",
        detail:
          "Rekonsiliasi Tutup Shift kasir tercatat otomatis untuk seluruh cabang usaha Anda.",
        badge: "Langkah 4 • Evaluasi",
        previewTitle: "Laporan Shift #1 Siap Ditinjau",
        previewSummary: "Seluruh cabang Tasikmalaya, Bandung, dan Garut tersinkronisasi.",
        metrics: [
          { label: "Cabang Aktif", value: "3 Outlet" },
          { label: "Status Shift", value: "Tercatat", accent: true },
          { label: "Export", value: "Excel / PDF" },
        ],
      },
    ],
  },
};

const STEP_DURATION_MS = 3200;

/**
 * Interactive animated demo video player for #how-it-works plus closing CTA banner.
 */
export function HowItWorksSection({ videoSources }: HowItWorksSectionProps) {
  const [activeTab, setActiveTab] = useState<FlowTabKey>("cashier");
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const currentFlow = FLOWS[activeTab];
  const currentStep = currentFlow.steps[activeStep];
  const customVideoSrc = videoSources?.[activeTab];

  // Auto-advance step loop when playing and no custom MP4 overrides the stage
  useEffect(() => {
    if (!isPlaying || customVideoSrc) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % currentFlow.steps.length);
    }, STEP_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, activeTab, currentFlow.steps.length, customVideoSrc]);

  // GSAP stage transition and animated progress bar per step
  useEffect(() => {
    if (customVideoSrc) return;

    const ctx = gsap.context(() => {
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", clearProps: "transform" },
        );
      }

      if (progressBarRef.current) {
        gsap.killTweensOf(progressBarRef.current);
        if (isPlaying) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: STEP_DURATION_MS / 1000,
              ease: "none",
              transformOrigin: "left center",
            },
          );
        } else {
          gsap.set(progressBarRef.current, { scaleX: 1, transformOrigin: "left center" });
        }
      }
    });

    return () => ctx.revert();
  }, [activeTab, activeStep, isPlaying, customVideoSrc]);

  const handleTabChange = (tab: FlowTabKey) => {
    setActiveTab(tab);
    setActiveStep(0);
    setIsPlaying(true);
  };

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-t border-[#003082]/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#003082]/10 bg-white px-3.5 py-1 text-xs font-bold tracking-wide text-[#003082]">
              <span className="h-2 w-2 rounded-full bg-[#0dcdb8]" />
              Cara Kerja ResikPOS
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Simulasi Alur Kerja Kasir &amp; Manajemen
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Tonton peragaan interaktif bagaimana transaksi kasir dan pengelolaan stok
              berjalan otomatis dari awal hingga tutup shift.
            </p>
          </div>

          {/* Tab Switcher */}
          <div
            role="tablist"
            aria-label="Pilih simulasi alur kerja"
            className="inline-flex rounded-xl border border-[#003082]/10 bg-white p-1.5 shadow-xs self-start lg:self-auto"
          >
            {(Object.keys(FLOWS) as FlowTabKey[]).map((key) => {
              const selected = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleTabChange(key)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    selected
                      ? "bg-[#003082] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#003082]"
                  }`}
                >
                  {FLOWS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Demo Video Frame + Step Navigator */}
        <div className="how-reveal mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: iPad Video Player Frame */}
          <div className="lg:col-span-7">
            <IpadFrame urlLabel={currentFlow.urlLabel}>
              {customVideoSrc ? (
                <video
                  key={customVideoSrc}
                  src={customVideoSrc}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="aspect-video w-full bg-slate-950 object-cover"
                />
              ) : (
                <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                  {/* Player Controls Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#003082]/10 bg-white px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#0dcdb8]" />
                      <span className="text-xs font-bold text-[#003082]">
                        {currentFlow.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        Langkah {currentStep.stepNumber} / 0{currentFlow.steps.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        aria-label={isPlaying ? "Jeda animasi" : "Putar animasi"}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#003082] px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#00225d]"
                      >
                        {isPlaying ? "❚❚ Pause" : "▶ Play"}
                      </button>
                    </div>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#003082]/10">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full rounded-full bg-[#0dcdb8]"
                    />
                  </div>

                  {/* Animated Stage */}
                  <div
                    ref={stageRef}
                    className="mt-3 flex flex-1 flex-col justify-between rounded-2xl border border-[#003082]/10 bg-white p-4 sm:p-6 shadow-xs"
                  >
                    <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0dcdb8]/15 px-3 py-1 text-[11px] font-bold text-[#003082]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0dcdb8]" />
                        {currentStep.badge}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        Simulasi Auto-Play
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-950 sm:text-xl">
                      {currentStep.previewTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {currentStep.previewSummary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {currentStep.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className={`rounded-xl border p-3 ${
                            metric.accent
                              ? "border-[#0dcdb8] bg-[#0dcdb8]/10"
                              : "border-[#003082]/10 bg-slate-50"
                          }`}
                        >
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                            {metric.label}
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#003082]">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                    </div>

                    {/* Visual Flow Timeline inside Frame */}
                    <div className="mt-5 flex items-center gap-1.5">
                      {currentFlow.steps.map((step, idx) => (
                        <button
                          key={step.stepNumber}
                          type="button"
                          aria-label={`Lompat ke ${step.title}`}
                          onClick={() => setActiveStep(idx)}
                          className={`h-2 flex-1 rounded-full transition-all ${
                            idx === activeStep
                              ? "bg-[#003082]"
                              : idx < activeStep
                                ? "bg-[#0dcdb8]"
                                : "bg-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </IpadFrame>
          </div>

          {/* Right: Clickable Step Indicators */}
          <div className="space-y-3 lg:col-span-5">
            {currentFlow.steps.map((step, index) => {
              const isCurrent = index === activeStep;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all sm:p-5 ${
                    isCurrent
                      ? "border-[#003082] bg-white shadow-md shadow-[#003082]/10"
                      : "border-[#003082]/10 bg-white/70 hover:border-[#0dcdb8] hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                        isCurrent
                          ? "bg-[#0dcdb8] text-slate-950"
                          : "bg-[#003082]/10 text-[#003082]"
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-950 sm:text-base">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Concise Closing CTA Banner before Footer */}
        <div className="how-reveal mt-16 rounded-3xl border border-[#003082]/10 bg-[#003082] p-8 shadow-xl shadow-[#003082]/10 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#0dcdb8]">
                Siap Digunakan Hari Ini
              </span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Rapikan operasional kasir &amp; stok usaha bersama ResikPOS
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                Masuk ke dashboard web untuk mengelola menu dan laporan, atau unduh
                aplikasi Android untuk perangkat kasir Anda.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl bg-[#0dcdb8] px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:bg-[#0dcdb8]/90"
              >
                Mulai Sekarang
              </Link>
              <Link
                href="resikpos.apk"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15"
              >
                Unduh Aplikasi Android
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
