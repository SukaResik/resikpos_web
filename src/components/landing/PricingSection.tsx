"use client";

import Link from "next/link";
import React, { useEffect, useState, useSyncExternalStore } from "react";
import {
  getNullServerSnapshot,
  getStoredAuth,
  getSubscriptionStatus,
  getTokenSnapshot,
  subscribeAuthStorage,
} from "../../lib/api";

const PROMO_CODE = "sukaresikposlaunching";
const ALREADY_USED_MESSAGE =
  "Akun Anda sudah pernah menggunakan promo launching. Harga paket Basic berlaku tarif normal Rp 299.000 /bln";

/**
 * Pricing section (#pricing) styled after the poster's "Skema Harga Berlangganan".
 * Promo redeem on Basic validates against the logged-in account via backend when signed in,
 * and allows free preview simulation for visitors before login (no localStorage lock).
 */
export function PricingSection() {
  const [promoInput, setPromoInput] = useState("");
  const [promoPreviewApplied, setPromoPreviewApplied] = useState(false);
  const [accountPromoUsed, setAccountPromoUsed] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  const authToken = useSyncExternalStore(
    subscribeAuthStorage,
    getTokenSnapshot,
    getNullServerSnapshot,
  );
  const isLoggedIn = Boolean(authToken);

  useEffect(() => {
    const auth = getStoredAuth();
    if (!auth.token) return;

    let isMounted = true;

    getSubscriptionStatus()
      .then((res) => {
        if (!isMounted || !res.ok || !res.data?.success) return;
        const eligible = Boolean(res.data.data?.eligible_for_launching_promo);
        if (!eligible) {
          setAccountPromoUsed(true);
          setPromoPreviewApplied(false);
          setFeedback({
            type: "info",
            message: ALREADY_USED_MESSAGE,
          });
        }
      })
      .catch(() => {
        // Keep public preview state if backend is offline
      });

    return () => {
      isMounted = false;
    };
  }, [authToken]);

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();

    if (accountPromoUsed) {
      setPromoPreviewApplied(false);
      setFeedback({
        type: "info",
        message: ALREADY_USED_MESSAGE,
      });
      return;
    }

    const normalized = promoInput.trim().toLowerCase();
    if (!normalized) {
      setFeedback({
        type: "error",
        message: "Masukkan kode promo terlebih dahulu.",
      });
      return;
    }

    if (normalized !== PROMO_CODE) {
      setPromoPreviewApplied(false);
      setFeedback({
        type: "error",
        message: "Kode promo tidak valid. Periksa kembali penulisan kode Anda.",
      });
      return;
    }

    setPromoPreviewApplied(true);
    setFeedback({
      type: "success",
      message: isLoggedIn
        ? "Kode promo valid! Klik Pilih Paket Basic untuk mengaktifkan harga Rp 189.000 /bln."
        : "Harga khusus 1x langganan pertama (berlaku setelah login).",
    });
  };

  const buildPlanHref = (plan: "basic" | "pro" | "premium") => {
    const params = new URLSearchParams();
    params.set("plan", plan);
    if (plan === "basic" && promoPreviewApplied && !accountPromoUsed) {
      params.set("promo", PROMO_CODE);
    }
    const baseRoute = isLoggedIn ? "/dashboard/subscription" : "/login";
    return `${baseRoute}?${params.toString()}`;
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-t border-[#003082]/10 bg-white/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Heading styled like poster divider */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#003082]">
            <span className="h-px w-8 bg-[#0dcdb8]" />
            <span>Paket Berlangganan</span>
            <span className="h-px w-8 bg-[#0dcdb8]" />
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#003082] sm:text-4xl">
            Skema Harga Berlangganan
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Pilih paket operasional yang paling sesuai dengan kebutuhan outlet Anda saat ini.
          </p>
        </div>

        {/* 3 Poster-Style Tier Cards */}
        <div className="pricing-grid mt-16 grid grid-cols-1 gap-8 pt-4 lg:grid-cols-3 lg:items-stretch">
          {/* 1. BASIC CARD */}
          <article className="pricing-card opacity-100 relative flex flex-col justify-between rounded-2xl border border-[#003082]/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#003082]/10">
            {/* Overlapping White Circular User Icon */}
            <div className="absolute -top-7 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#003082] bg-white text-[#003082] shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>

            <div>
              {/* Solid Top Header */}
              <div className="rounded-t-2xl bg-[#003082] pt-9 pb-4 text-center">
                <h3 className="text-lg font-bold text-white">Basic</h3>
              </div>

              <div className="px-6 pt-6 pb-4 text-center">
                {promoPreviewApplied && !accountPromoUsed ? (
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0dcdb8]/15 px-3 py-1 text-[11px] font-bold text-[#003082]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0dcdb8]" />
                      Harga khusus 1x langganan pertama (berlaku setelah login)
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-400 line-through">
                      Rp 299.000 /bln
                    </p>
                    <div className="mt-1 flex items-baseline justify-center gap-1">
                      <span className="text-xs font-bold text-[#003082]">Rp</span>
                      <span className="text-3xl font-bold tracking-tight text-[#0dcdb8]">
                        189.000
                      </span>
                      <span className="text-xs font-semibold text-slate-500">/bln</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-xs font-bold text-slate-700">Rp</span>
                    <span className="text-3xl font-bold tracking-tight text-slate-950">
                      299.000
                    </span>
                    <span className="text-xs font-semibold text-slate-500">/bln</span>
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  1 perangkat kasir, stok dasar, kelola menu, laporan penjualan, integrasi
                  QRIS.
                </p>

                {/* Promo Code Redeem Box (Only on Basic) */}
                <div className="mt-5 rounded-xl border border-[#003082]/10 bg-slate-50 p-3 text-left">
                  <p className="text-[11px] font-bold text-[#003082]">
                    Simulasi / Klaim Kode Promo Launching
                  </p>
                  <form onSubmit={handleRedeem} className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Masukkan kode promo..."
                      aria-label="Kode promo Basic"
                      disabled={accountPromoUsed}
                      className="min-w-0 flex-1 rounded-lg border border-[#003082]/15 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0dcdb8] focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                    />
                    <button
                      type="submit"
                      disabled={accountPromoUsed}
                      className="shrink-0 rounded-lg bg-[#003082] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#00225d] disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      Redeem
                    </button>
                  </form>

                  {feedback && (
                    <p
                      className={`mt-2 text-[11px] leading-snug ${
                        feedback.type === "success"
                          ? "font-semibold text-emerald-700"
                          : feedback.type === "error"
                            ? "font-medium text-rose-600"
                            : "text-slate-600"
                      }`}
                    >
                      {feedback.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <Link
                href={buildPlanHref("basic")}
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#003082] bg-white px-5 py-3 text-sm font-bold text-[#003082] transition-all hover:bg-[#003082] hover:text-white"
              >
                {promoPreviewApplied && !accountPromoUsed
                  ? "Pilih Paket Basic (Promo)"
                  : "Pilih Paket Basic"}
              </Link>
            </div>
          </article>

          {/* 2. PRO CARD (HIGHLIGHTED) */}
          <article className="pricing-card opacity-100 relative flex flex-col justify-between rounded-2xl border-2 border-[#0dcdb8] bg-white shadow-lg shadow-[#0dcdb8]/10 transition-all duration-300 hover:-translate-y-1">
            {/* Overlapping White Circular Star Icon */}
            <div className="absolute -top-7 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#0dcdb8] bg-white text-[#0dcdb8] shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.3l-5.8 3.06 1.11-6.46-4.7-4.58 6.49-.94L12 2.5z" />
              </svg>
            </div>

            <div>
              <div className="rounded-t-[14px] bg-[#0dcdb8] pt-9 pb-4 text-center">
                <h3 className="text-lg font-bold text-white">Pro</h3>
              </div>

              <div className="px-6 pt-6 pb-4 text-center">
                <span className="inline-flex rounded-full bg-[#003082]/10 px-3 py-1 text-[11px] font-bold text-[#003082]">
                  Paling Diminati UMKM
                </span>

                <div className="mt-3 flex items-baseline justify-center gap-1">
                  <span className="text-xs font-bold text-slate-700">Rp</span>
                  <span className="text-3xl font-bold tracking-tight text-slate-950">
                    499.000
                  </span>
                  <span className="text-xs font-semibold text-slate-500">/bln</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Hingga 3 kasir, stok lanjutan, manajemen resep &amp; bahan baku, kelola
                  staf/shift, live chat support.
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#003082]/10 pt-5 text-left text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0dcdb8]" />
                    Sinkronisasi Web &amp; Aplikasi Android
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0dcdb8]" />
                    Pemotongan stok bahan baku otomatis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0dcdb8]" />
                    Kontrol shift kasir &amp; live chat support
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <Link
                href={buildPlanHref("pro")}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#003082] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#003082]/15 transition-all hover:bg-[#00225d]"
              >
                Pilih Paket Pro
              </Link>
            </div>
          </article>

          {/* 3. PREMIUM CARD (100% SOLID & ACTIVE) */}
          <article className="pricing-card opacity-100 relative flex flex-col justify-between rounded-2xl border border-[#003082]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#003082]/10">
            {/* Overlapping White Circular Crown Icon */}
            <div className="absolute -top-7 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#003082] bg-white text-[#003082] shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M3 18h18v2H3v-2zm0-2l2-9 4.5 4L12 5l2.5 6L19 7l2 9H3z" />
              </svg>
            </div>

            <div>
              <div className="rounded-t-2xl bg-[#003082] pt-9 pb-4 text-center">
                <h3 className="text-lg font-bold text-white">Premium</h3>
              </div>

              <div className="px-6 pt-6 pb-4 text-center">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-xs font-bold text-slate-700">Rp</span>
                  <span className="text-3xl font-bold tracking-tight text-slate-950">
                    699.000
                  </span>
                  <span className="text-xs font-semibold text-slate-500">/bln</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Perangkat kasir tak terbatas, kendali multi-cabang terpusat, analitik
                  &amp; prediksi penjualan, auto-restock inventori, priority support 24/7.
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#003082]/10 pt-5 text-left text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#003082]" />
                    Perangkat kasir &amp; cabang tak terbatas
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#003082]" />
                    Analitik prediksi penjualan &amp; auto-restock
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#003082]" />
                    Priority support 24/7
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <Link
                href={buildPlanHref("premium")}
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#003082] bg-white px-5 py-3 text-sm font-bold text-[#003082] transition-all hover:bg-[#003082] hover:text-white"
              >
                Pilih Paket Premium
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
