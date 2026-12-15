"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { API_BASE_URL } from "../../../lib/api";

function normalizePlanParam(raw: string | null) {
  const val = (raw || "").trim().toLowerCase();
  if (val === "basic" || val === "pro" || val === "premium") {
    return val;
  }
  return null;
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const planParam = normalizePlanParam(searchParams.get("plan"));
  const promoParam = (searchParams.get("promo") || "").trim();

  const [merchantEmail, setMerchantEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          merchant_email: merchantEmail.trim(),
          username: username.trim(),
          password: password,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        localStorage.setItem("resikpos_owner_token", result.data.token);
        localStorage.setItem("resikpos_user_data", JSON.stringify(result.data.user));

        if (planParam) {
          const nextParams = new URLSearchParams();
          nextParams.set("plan", planParam);
          if (promoParam) {
            nextParams.set("promo", promoParam);
          }
          router.push(`/dashboard/subscription?${nextParams.toString()}`);
        } else {
          router.push("/dashboard");
        }
      } else {
        setErrorMessage(
          result.message || "Gagal masuk. Periksa kembali kredensial Anda.",
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("Tidak dapat terhubung ke server backend.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-(family-name:--font-arimo)">
      {/* Panel Kiri: Branding */}
      <div className="hidden flex-1 items-center justify-center bg-[#013574] p-12 lg:flex">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold tracking-tight text-white">
            Resik<span className="text-[#0dcdb8]">POS</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Sistem Manajemen Kasir &amp; Outlet Multi-Tier Terpadu. Kelola bisnis retail
            dan F&amp;B dengan mudah dalam satu platform cloud.
          </p>
        </div>
      </div>

      {/* Panel Kanan: Form Login */}
      <div className="flex flex-1 items-center justify-center bg-white p-8 shadow-xl lg:rounded-l-3xl">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-800">Login</h2>
            <p className="mt-1 text-sm text-slate-500">
              Masukkan akun manajemen merchant Anda untuk melanjutkan.
            </p>
          </div>

          {planParam && (
            <div className="rounded-xl border border-[#0dcdb8]/40 bg-[#0dcdb8]/10 p-3.5 text-xs leading-relaxed text-[#003082]">
              <span className="font-bold uppercase">Paket dipilih: {planParam}</span>
              {promoParam ? (
                <span>
                  {" "}
                  • Kode promo <span className="font-bold">{promoParam}</span> akan
                  divalidasi pada akun Anda setelah login.
                </span>
              ) : (
                <span> • Anda akan diarahkan ke aktivasi paket setelah login.</span>
              )}
            </div>
          )}

          {errorMessage && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold tracking-wider text-slate-600">
                EMAIL MERCHANT
              </label>
              <input
                type="email"
                required
                placeholder="cth: owner@resikjaya.com"
                value={merchantEmail}
                onChange={(e) => setMerchantEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-800 focus:border-[#0dcdb8] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold tracking-wider text-slate-600">
                USERNAME AKUN
              </label>
              <input
                type="text"
                required
                placeholder="cth: owner_utama"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-800 focus:border-[#0dcdb8] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold tracking-wider text-slate-600">
                PASSWORD
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-800 focus:border-[#0dcdb8] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-[#0dcdb8] py-4 text-base font-bold text-white shadow-lg shadow-teal-500/20 transition-all hover:bg-[#0bbdb0] disabled:opacity-70"
            >
              {isLoading ? "Memproses..." : "Login"}
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link
              href="/"
              className="text-xs text-slate-400 transition-colors hover:text-slate-600"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OwnerLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-[#003082]">
          Memuat halaman login...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
