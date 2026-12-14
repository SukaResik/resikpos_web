"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function OwnerLoginPage() {
  const router = useRouter();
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
      const response = await fetch("http://localhost:3000/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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

        router.push("/dashboard");
      } else {
        setErrorMessage(result.message || "Gagal masuk. Periksa kembali kredensial Anda.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("Tidak dapat terhubung ke server backend.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Panel Kiri: Branding */}
      <div className="hidden lg:flex flex-1 bg-[#013574] justify-center items-center p-12">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold text-white tracking-tight">
            Resik<span className="text-[#0dcdb8]">POS</span>
          </h1>
          <p className="text-slate-300 mt-4 text-base leading-relaxed">
            Sistem Manajemen Kasir & Outlet Multi-Tier Terpadu. Kelola bisnis retail dan F&B dengan mudah dalam satu platform cloud.
          </p>
        </div>
      </div>

      {/* Panel Kanan: Form Login */}
      <div className="flex flex-1 justify-center items-center p-8 bg-white lg:rounded-l-3xl shadow-xl">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-800">Login</h2>
            <p className="text-sm text-slate-500 mt-1">
              Masukkan akun manajemen merchant Anda untuk melanjutkan.
            </p>
          </div>

          {errorMessage && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 tracking-wider mb-1">
                EMAIL MERCHANT
              </label>
              <input
                type="email"
                required
                placeholder="cth: owner@resikjaya.com"
                value={merchantEmail}
                onChange={(e) => setMerchantEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:border-[#0dcdb8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 tracking-wider mb-1">
                USERNAME AKUN
              </label>
              <input
                type="text"
                required
                placeholder="cth: owner_utama"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:border-[#0dcdb8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 tracking-wider mb-1">
                PASSWORD
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:border-[#0dcdb8]"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#0dcdb8] hover:bg-[#0bbdb0] text-white font-bold rounded-xl shadow-lg shadow-teal-500/20 transition-all disabled:opacity-70 text-base"
            >
              {isLoading ? "Memproses..." : "Login"}
            </button>
          </form>

          <div className="text-center mt-4">
            <Link href="/" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}