"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  clearStoredAuth,
  getNullServerSnapshot,
  getStoredAuth,
  getSubscriptionStatus,
  getTokenSnapshot,
  getUserRawSnapshot,
  logoutOwner,
  subscribeAuthStorage,
} from "../../lib/api";

interface UserInfo {
  id: number;
  name: string;
  username: string;
  role: string;
  subscription_tier?: string;
}

interface SubscriptionStatusData {
  business_name: string;
  subscription_tier: string;
  subscription_valid_until: string | null;
  eligible_for_launching_promo: boolean;
  launching_promo_used: boolean;
}

function formatDate(isoString: string | null | undefined) {
  if (!isoString) return "Belum aktif / Masa percobaan";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function DashboardPage() {
  const router = useRouter();
  const token = useSyncExternalStore(
    subscribeAuthStorage,
    getTokenSnapshot,
    getNullServerSnapshot,
  );
  const rawUser = useSyncExternalStore(
    subscribeAuthStorage,
    getUserRawSnapshot,
    getNullServerSnapshot,
  );
  const user = useMemo<UserInfo | null>(() => {
    if (!rawUser) return null;
    try {
      return JSON.parse(rawUser) as UserInfo;
    } catch {
      return null;
    }
  }, [rawUser]);

  const [statusData, setStatusData] = useState<SubscriptionStatusData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const auth = getStoredAuth();
    if (!auth.token) {
      router.replace("/login");
      return;
    }

    let isMounted = true;
    getSubscriptionStatus()
      .then((res) => {
        if (!isMounted) return;
        if (res.status === 401) {
          clearStoredAuth();
          router.replace("/login");
          return;
        }
        if (res.ok && res.data?.success) {
          setStatusData(res.data.data);
        } else {
          setError(res.data?.message || "Gagal memuat status langganan.");
        }
      })
      .catch(() => {
        if (isMounted) {
          setError("Tidak dapat terhubung ke server backend ResikPOS.");
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [router, token]);

  const handleLogout = async () => {
    await logoutOwner();
    router.push("/login");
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
              Resik<span className="text-[#0dcdb8]">POS</span> Dashboard
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/subscription"
              className="rounded-xl border border-[#003082]/15 bg-slate-50 px-4 py-2 text-xs font-bold text-[#003082] transition-colors hover:border-[#003082] hover:bg-white sm:text-sm"
            >
              Kelola Langganan
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl bg-[#003082] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#00225d] sm:text-sm"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        <div className="rounded-3xl border border-[#003082]/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0dcdb8]/15 px-3 py-1 text-xs font-bold text-[#003082]">
                <span className="h-2 w-2 rounded-full bg-[#0dcdb8]" />
                Sesi Owner Aktif
              </span>
              <h1 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">
                Selamat datang, {user?.name || "Owner"}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {statusData?.business_name
                  ? `Merchant: ${statusData.business_name} • Role: ${user?.role || "Owner"}`
                  : `Username: ${user?.username || "-"} • Role: ${user?.role || "Owner"}`}
              </p>
            </div>

            <Link
              href="/dashboard/subscription"
              className="inline-flex items-center justify-center rounded-xl bg-[#003082] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#003082]/10 transition-all hover:bg-[#00225d]"
            >
              Lihat / Upgrade Paket
            </Link>
          </div>

          {error && (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              {error}
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#003082]/10 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Paket Aktif
              </p>
              <p className="mt-2 text-2xl font-bold text-[#003082]">
                {isLoading
                  ? "Memuat..."
                  : statusData?.subscription_tier || user?.subscription_tier || "Basic"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Tier langganan merchant saat ini
              </p>
            </div>

            <div className="rounded-2xl border border-[#003082]/10 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Masa Berlaku Langganan
              </p>
              <p className="mt-2 text-lg font-bold text-slate-950">
                {isLoading ? "Memuat..." : formatDate(statusData?.subscription_valid_until)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Diperpanjang otomatis setelah checkout
              </p>
            </div>

            <div className="rounded-2xl border border-[#003082]/10 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Status Promo Launching
              </p>
              <p className="mt-2 text-lg font-bold text-[#0dcdb8]">
                {isLoading
                  ? "Memuat..."
                  : statusData?.eligible_for_launching_promo
                    ? "Tersedia (1x Basic)"
                    : "Sudah Terpakai / Tidak Tersedia"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Kode: <span className="font-semibold">sukaresikposlaunching</span>
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#003082]/10 pt-6">
            <p className="text-xs text-slate-500">
              Kelola langganan, aktivasi promo launching pertama, dan lihat riwayat
              transaksi akun Anda di menu Kelola Langganan.
            </p>
            <Link
              href="/"
              className="text-xs font-bold text-[#003082] transition-colors hover:text-[#0dcdb8]"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
