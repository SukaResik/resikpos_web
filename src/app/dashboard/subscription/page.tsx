"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useCallback, useEffect, useState } from "react";
import {
  checkoutSubscription,
  clearStoredAuth,
  getStoredAuth,
  getSubscriptionStatus,
  validateSubscriptionPromo,
} from "../../../lib/api";

type PlanKey = "basic" | "pro" | "premium";

interface PlanItem {
  key: PlanKey;
  tier: string;
  name: string;
  basePrice: number;
  description: string;
}

interface SubscriptionHistoryItem {
  id: number;
  plan_tier: string;
  base_price: number;
  discount_amount: number;
  final_price: number;
  promo_code: string | null;
  status: string;
  valid_until: string;
  created_at: string;
}

interface SubscriptionStatus {
  business_name: string;
  subscription_tier: string;
  subscription_valid_until: string | null;
  launching_promo_used: boolean;
  has_basic_subscription_history: boolean;
  eligible_for_launching_promo: boolean;
  history: SubscriptionHistoryItem[];
}

const PLANS: PlanItem[] = [
  {
    key: "basic",
    tier: "Basic",
    name: "Basic",
    basePrice: 299000,
    description:
      "1 perangkat kasir, stok dasar, kelola menu, laporan penjualan, integrasi QRIS.",
  },
  {
    key: "pro",
    tier: "Pro",
    name: "Pro",
    basePrice: 499000,
    description:
      "Hingga 3 kasir, stok lanjutan, manajemen resep & bahan baku, kelola staf/shift, live chat support.",
  },
  {
    key: "premium",
    tier: "Premium",
    name: "Premium",
    basePrice: 699000,
    description:
      "Perangkat kasir tak terbatas, kendali multi-cabang terpusat, analitik & prediksi penjualan, auto-restock inventori, priority support 24/7.",
  },
];

const LAUNCHING_PROMO_CODE = "sukaresikposlaunching";
const BASIC_PROMO_PRICE = 189000;
const ALREADY_USED_MESSAGE =
  "Akun Anda sudah pernah menggunakan promo launching. Harga paket Basic berlaku tarif normal Rp 299.000 /bln";

function normalizePlan(raw: string | null): PlanKey {
  const val = (raw || "").trim().toLowerCase();
  if (val === "pro" || val === "premium" || val === "basic") {
    return val;
  }
  return "basic";
}

function formatRupiah(amount: number) {
  return `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;
}

function formatDate(iso: string | null | undefined) {
  if (!iso) return "Belum aktif";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

function SubscriptionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPlan = normalizePlan(searchParams.get("plan"));
  const initialPromo = (searchParams.get("promo") || "").trim();

  const [selectedPlan, setSelectedPlan] = useState<PlanKey>(initialPlan);
  const [promoInput, setPromoInput] = useState(initialPromo);
  const [validatedPromo, setValidatedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<{
    type: "success" | "error" | "warning";
    message: string;
  } | null>(null);

  const [statusData, setStatusData] = useState<SubscriptionStatus | null>(null);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);
  const [isValidatingPromo, setIsValidatingPromo] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadStatus = useCallback(async () => {
    const res = await getSubscriptionStatus();

    if (res.status === 401) {
      clearStoredAuth();
      const params = new URLSearchParams();
      params.set("plan", initialPlan);
      if (initialPromo) params.set("promo", initialPromo);
      router.replace(`/login?${params.toString()}`);
      return null;
    }

    if (res.ok && res.data?.success) {
      setStatusData(res.data.data);
      return res.data.data as SubscriptionStatus;
    }

    return null;
  }, [initialPlan, initialPromo, router]);

  useEffect(() => {
    const auth = getStoredAuth();
    if (!auth.token) {
      const params = new URLSearchParams();
      params.set("plan", initialPlan);
      if (initialPromo) params.set("promo", initialPromo);
      router.replace(`/login?${params.toString()}`);
      return;
    }

    let isMounted = true;

    getSubscriptionStatus()
      .then(async (res) => {
        if (!isMounted) return;

        if (res.status === 401) {
          clearStoredAuth();
          const params = new URLSearchParams();
          params.set("plan", initialPlan);
          if (initialPromo) params.set("promo", initialPromo);
          router.replace(`/login?${params.toString()}`);
          return;
        }

        if (!res.ok || !res.data?.success) return;

        const status = res.data.data as SubscriptionStatus;
        setStatusData(status);

        // Validasi otomatis jika ada parameter promo dari halaman landing / login
        if (initialPromo) {
          const promoRes = await validateSubscriptionPromo(initialPlan, initialPromo);
          if (!isMounted) return;

          if (promoRes.ok && promoRes.data?.data?.valid) {
            setValidatedPromo(LAUNCHING_PROMO_CODE);
            setPromoFeedback({
              type: "success",
              message:
                promoRes.data.message ||
                "Promo launching berlaku! Harga khusus Basic pertama Rp 189.000 /bln.",
            });
          } else if (
            promoRes.data?.code === "PROMO_ALREADY_USED" ||
            !status.eligible_for_launching_promo
          ) {
            setValidatedPromo(null);
            setPromoFeedback({
              type: "warning",
              message: promoRes.data?.message || ALREADY_USED_MESSAGE,
            });
          } else {
            setValidatedPromo(null);
            setPromoFeedback({
              type: "error",
              message: promoRes.data?.message || "Kode promo tidak valid.",
            });
          }
        }
      })
      .finally(() => {
        if (isMounted) setIsLoadingStatus(false);
      });

    return () => {
      isMounted = false;
    };
  }, [initialPlan, initialPromo, router]);

  const activePlan = PLANS.find((p) => p.key === selectedPlan) || PLANS[0];
  const isBasicPromoApplied =
    selectedPlan === "basic" &&
    validatedPromo === LAUNCHING_PROMO_CODE &&
    Boolean(statusData?.eligible_for_launching_promo);

  const finalBill = isBasicPromoApplied ? BASIC_PROMO_PRICE : activePlan.basePrice;

  const handleValidatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutMessage(null);

    const trimmed = promoInput.trim();
    if (!trimmed) {
      setValidatedPromo(null);
      setPromoFeedback({
        type: "error",
        message: "Masukkan kode promo terlebih dahulu.",
      });
      return;
    }

    setIsValidatingPromo(true);
    try {
      const res = await validateSubscriptionPromo(selectedPlan, trimmed);
      if (res.ok && res.data?.data?.valid) {
        setValidatedPromo(LAUNCHING_PROMO_CODE);
        setPromoFeedback({
          type: "success",
          message:
            res.data.message ||
            "Kode promo valid! Harga khusus langganan Basic pertama Rp 189.000 /bln.",
        });
      } else {
        setValidatedPromo(null);
        setPromoFeedback({
          type: res.data?.code === "PROMO_ALREADY_USED" ? "warning" : "error",
          message: res.data?.message || "Kode promo tidak valid.",
        });
      }
    } catch {
      setPromoFeedback({
        type: "error",
        message: "Gagal memvalidasi kode promo ke server backend.",
      });
    } finally {
      setIsValidatingPromo(false);
    }
  };

  const handleCheckout = async () => {
    setCheckoutMessage(null);
    setIsCheckingOut(true);

    try {
      const promoToSend = isBasicPromoApplied ? LAUNCHING_PROMO_CODE : undefined;
      const res = await checkoutSubscription(selectedPlan, promoToSend);

      if (res.ok && res.data?.success) {
        setCheckoutMessage({
          type: "success",
          text: res.data.message || "Langganan berhasil diaktifkan.",
        });
        setValidatedPromo(null);
        setPromoInput("");
        setPromoFeedback(null);
        await loadStatus();
      } else if (res.data?.code === "PROMO_ALREADY_USED") {
        setValidatedPromo(null);
        setPromoFeedback({
          type: "warning",
          message: res.data?.message || ALREADY_USED_MESSAGE,
        });
        setCheckoutMessage({
          type: "error",
          text: res.data?.message || ALREADY_USED_MESSAGE,
        });
        await loadStatus();
      } else {
        setCheckoutMessage({
          type: "error",
          text: res.data?.message || "Gagal memproses aktivasi langganan.",
        });
      }
    } catch {
      setCheckoutMessage({
        type: "error",
        text: "Tidak dapat terhubung ke server backend.",
      });
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-[#003082] font-(family-name:--font-arimo)">
      <header className="border-b border-[#003082]/10 bg-white">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/icon.png"
              alt="ResikPOS Logo"
              width={34}
              height={34}
              className="object-contain"
            />
            <span className="text-lg font-bold tracking-tight text-[#003082]">
              Resik<span className="text-[#0dcdb8]">POS</span> Langganan
            </span>
          </Link>

          <div className="flex items-center gap-4 text-sm font-bold">
            <Link
              href="/dashboard"
              className="text-slate-600 transition-colors hover:text-[#003082]"
            >
              Dashboard
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-[#003082]/15 bg-slate-50 px-4 py-2 text-[#003082] transition-colors hover:bg-white"
            >
              Beranda
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0dcdb8]/15 px-3 py-1 text-xs font-bold text-[#003082]">
              <span className="h-2 w-2 rounded-full bg-[#0dcdb8]" />
              Aktivasi &amp; Pembayaran Langganan
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">
              Pilih &amp; Aktifkan Paket Merchant
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {statusData
                ? `${statusData.business_name} • Paket aktif: ${statusData.subscription_tier} (berlaku s.d. ${formatDate(statusData.subscription_valid_until)})`
                : "Memeriksa status langganan akun Anda..."}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Plan selector + promo code validation */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PLANS.map((plan) => {
                const isSelected = selectedPlan === plan.key;
                return (
                  <button
                    key={plan.key}
                    type="button"
                    onClick={() => {
                      setSelectedPlan(plan.key);
                      setCheckoutMessage(null);
                      if (plan.key !== "basic") {
                        setValidatedPromo(null);
                        setPromoFeedback(null);
                      }
                    }}
                    className={`rounded-2xl border p-5 text-left transition-all ${
                      isSelected
                        ? "border-2 border-[#003082] bg-white shadow-md shadow-[#003082]/10"
                        : "border-[#003082]/10 bg-white hover:border-[#0dcdb8]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-slate-950">
                        {plan.name}
                      </span>
                      {isSelected && (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#0dcdb8]" />
                      )}
                    </div>
                    <p className="mt-2 text-lg font-bold text-[#003082]">
                      {formatRupiah(plan.basePrice)}
                      <span className="text-xs font-normal text-slate-500"> /bln</span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {plan.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Promo Section for Basic */}
            {selectedPlan === "basic" && (
              <div className="rounded-2xl border border-[#003082]/10 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-950">
                    Validasi Kode Promo Launching (Khusus Paket Basic Pertama)
                  </h2>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      statusData?.eligible_for_launching_promo
                        ? "bg-[#0dcdb8]/15 text-[#003082]"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {isLoadingStatus
                      ? "Mengecek akun..."
                      : statusData?.eligible_for_launching_promo
                        ? "Akun Memenuhi Syarat"
                        : "Sudah Terpakai / Tarif Normal"}
                  </span>
                </div>

                <form onSubmit={handleValidatePromo} className="mt-4 flex gap-2.5">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Masukkan kode promo (cth: sukaresikposlaunching)"
                    className="min-w-0 flex-1 rounded-xl border border-[#003082]/15 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0dcdb8] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isValidatingPromo || isLoadingStatus}
                    className="shrink-0 rounded-xl bg-[#003082] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#00225d] disabled:opacity-60"
                  >
                    {isValidatingPromo ? "Cek..." : "Redeem"}
                  </button>
                </form>

                {promoFeedback && (
                  <div
                    className={`mt-3 rounded-xl border p-3 text-xs leading-relaxed ${
                      promoFeedback.type === "success"
                        ? "border-emerald-200 bg-emerald-50 font-semibold text-emerald-800"
                        : promoFeedback.type === "warning"
                          ? "border-amber-200 bg-amber-50 font-medium text-amber-800"
                          : "border-rose-200 bg-rose-50 font-medium text-rose-700"
                    }`}
                  >
                    {promoFeedback.message}
                  </div>
                )}

                {!isLoadingStatus &&
                  statusData &&
                  !statusData.eligible_for_launching_promo &&
                  !promoFeedback && (
                    <p className="mt-3 text-xs text-slate-500">
                      {ALREADY_USED_MESSAGE}
                    </p>
                  )}
              </div>
            )}

            {/* Recent History */}
            <div className="rounded-2xl border border-[#003082]/10 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-bold text-slate-950">
                Riwayat Langganan Akun
              </h2>
              {isLoadingStatus ? (
                <p className="mt-3 text-xs text-slate-500">Memuat riwayat...</p>
              ) : statusData && statusData.history.length > 0 ? (
                <div className="mt-4 space-y-2.5">
                  {statusData.history.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#003082]/10 bg-slate-50 px-4 py-3 text-xs"
                    >
                      <div>
                        <p className="font-bold text-slate-950">
                          Paket {item.plan_tier}{" "}
                          {item.promo_code ? (
                            <span className="ml-1 rounded bg-[#0dcdb8]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#003082]">
                              {item.promo_code}
                            </span>
                          ) : null}
                        </p>
                        <p className="mt-0.5 text-slate-500">
                          Berlaku s.d. {formatDate(item.valid_until)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#003082]">
                          {formatRupiah(item.final_price)}
                        </p>
                        <span className="text-[11px] font-semibold text-emerald-700">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-slate-500">
                  Belum ada riwayat transaksi langganan tercatat untuk merchant ini.
                </p>
              )}
            </div>
          </div>

          {/* Right: Billing summary */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#003082]/15 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-bold text-slate-950">
                Ringkasan Tagihan
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Periode berlangganan 1 bulan sejak aktivasi
              </p>

              <div className="mt-6 space-y-3 border-t border-b border-[#003082]/10 py-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Paket Dipilih</span>
                  <span className="font-bold text-slate-950">{activePlan.name}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Harga Normal</span>
                  <span
                    className={
                      isBasicPromoApplied
                        ? "text-slate-400 line-through"
                        : "font-semibold text-slate-950"
                    }
                  >
                    {formatRupiah(activePlan.basePrice)} /bln
                  </span>
                </div>

                {isBasicPromoApplied && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Diskon Promo Launching (1x)</span>
                    <span className="font-bold">
                      -{formatRupiah(activePlan.basePrice - BASIC_PROMO_PRICE)}
                    </span>
                  </div>
                )}

                <div className="flex items-baseline justify-between border-t border-[#003082]/10 pt-3">
                  <span className="font-bold text-slate-950">Total Tagihan</span>
                  <span className="text-2xl font-bold text-[#003082]">
                    {formatRupiah(finalBill)}
                    <span className="text-xs font-normal text-slate-500"> /bln</span>
                  </span>
                </div>
              </div>

              {checkoutMessage && (
                <div
                  className={`mt-5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    checkoutMessage.type === "success"
                      ? "border-emerald-200 bg-emerald-50 font-semibold text-emerald-800"
                      : "border-rose-200 bg-rose-50 font-medium text-rose-700"
                  }`}
                >
                  {checkoutMessage.text}
                </div>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                disabled={isCheckingOut || isLoadingStatus}
                className="mt-6 w-full rounded-xl bg-[#003082] py-3.5 text-sm font-bold text-white shadow-md shadow-[#003082]/15 transition-all hover:bg-[#00225d] disabled:opacity-60"
              >
                {isCheckingOut
                  ? "Memproses Aktivasi..."
                  : `Aktifkan Paket ${activePlan.name} (${formatRupiah(finalBill)})`}
              </button>

              <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
                Promo <span className="font-semibold">sukaresikposlaunching</span> hanya
                berlaku 1 kali untuk langganan Basic pertama setiap akun merchant.
                Perpanjangan berikutnya otomatis menggunakan tarif normal Rp 299.000 /bln.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function SubscriptionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-medium text-[#003082] font-(family-name:--font-arimo)">
          Memuat halaman langganan...
        </div>
      }
    >
      <SubscriptionContent />
    </Suspense>
  );
}
