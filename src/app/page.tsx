"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FeaturesSection } from "../components/landing/FeaturesSection";
import { HowItWorksSection } from "../components/landing/HowItWorksSection";
import { IpadFrame } from "../components/landing/IpadFrame";
import { CashierScreen } from "../components/landing/PosScreens";
import { PricingSection } from "../components/landing/PricingSection";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how-it-works", label: "How It Works" },
];

interface FloatingBadge {
  title: string;
  description: string;
  positionClass: string;
  icon: React.ReactNode;
}

const FLOATING_BADGES: FloatingBadge[] = [
  {
    title: "Dinamis",
    description: "Pengelolaan menu, varian, dan harga fleksibel secara real-time.",
    positionClass: "xl:left-0 xl:top-20",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12 14l4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </svg>
    ),
  },
  {
    title: "Akurat",
    description:
      "Sinkronisasi stok dan manajemen bahan baku dapur otomatis berbasis resep.",
    positionClass: "xl:right-0 xl:top-10",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M9 14l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Terpusat",
    description:
      "Laporan penjualan harian/bulanan, integrasi QRIS, dan kendali multi-cabang.",
    positionClass: "xl:right-0 xl:bottom-12",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 3 5-6" />
      </svg>
    ),
  },
];

export default function LandingPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Animasi teks Hero masuk secara halus
      gsap.from(".hero-anim", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });

      // Animasi mockup tablet iPad masuk dengan rotasi halus
      if (mockupRef.current) {
        gsap.fromTo(
          mockupRef.current,
          { rotate: 3, y: 36, opacity: 0 },
          {
            rotate: 0,
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
        );
      }

      // Animasi floating badges halus
      gsap.from(".hero-badge", {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });

      // Animasi ScrollTrigger ringan dengan immediateRender: false agar tidak pernah tertahan di opacity: 0
      const scrollGroups = [
        { trigger: "#features", targets: ".features-reveal" },
        { trigger: "#pricing", targets: ".pricing-card" },
        { trigger: "#how-it-works", targets: ".how-reveal" },
      ];

      scrollGroups.forEach(({ trigger, targets }) => {
        gsap.fromTo(
          targets,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    }, pageRef);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div
      ref={pageRef}
      className="min-h-screen scroll-smooth bg-slate-50 text-[#003082] font-(family-name:--font-arimo) selection:bg-[#0dcdb8] selection:text-slate-950 overflow-x-hidden"
    >
      {/* Navbar Sederhana */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#003082]/10 bg-slate-50/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/icon.png"
              alt="ResikPOS Logo"
              width={36}
              height={36}
              className="object-contain"
              priority
            />
            <span className="text-lg font-bold tracking-tight text-[#003082]">
              Resik<span className="text-[#0dcdb8]">POS</span>
            </span>
          </Link>

          <div className="flex items-center gap-6 md:gap-10">
            <nav
              aria-label="Navigasi Utama"
              className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#003082]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-4 sm:flex">
              <Link
                href="resikpos.apk"
                className="text-sm font-bold text-[#003082] transition-colors hover:text-[#0dcdb8]"
              >
                Get App
              </Link>
              <Link
                href="/login"
                className="rounded-xl bg-[#003082] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-[#003082]/10 transition-all hover:bg-[#00225d]"
              >
                Login
              </Link>
            </div>

            {/* Tombol Menu Mobile */}
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#003082]/10 bg-white text-[#003082] transition-colors hover:border-[#003082]/30 md:hidden"
            >
              {isMobileMenuOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Panel Navigasi Mobile */}
        {isMobileMenuOpen && (
          <div className="border-t border-[#003082]/10 bg-white px-6 py-5 shadow-md md:hidden">
            <nav aria-label="Navigasi Mobile" className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#003082]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#003082]/10 pt-4 sm:hidden">
              <Link
                href="resikpos.apk"
                onClick={closeMobileMenu}
                className="inline-flex items-center justify-center rounded-xl border border-[#003082]/15 bg-slate-50 px-4 py-2.5 text-sm font-bold text-[#003082] transition-colors hover:bg-white"
              >
                Get App
              </Link>
              <Link
                href="/login"
                onClick={closeMobileMenu}
                className="inline-flex items-center justify-center rounded-xl bg-[#003082] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#00225d]"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section (Poster Reference + Real 4:3 Landscape iPad Mockup) */}
        <section ref={heroRef} className="relative pt-28 pb-20 sm:pt-32 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 right-0 h-56 w-56 rounded-full bg-[#0dcdb8]/10 blur-3xl"
          />

          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            {/* Centered Poster-Style Headline & CTAs */}
            <div className="mx-auto max-w-3xl text-center">
              <div className="hero-anim inline-flex items-center gap-2 rounded-full border border-[#003082]/10 bg-white px-4 py-1.5 text-xs font-bold text-[#003082] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#0dcdb8]" />
                SukaResik • Ekosistem Point of Sale Terintegrasi
              </div>

              <h1 className="hero-anim mt-5 text-4xl font-bold leading-tight tracking-tight text-[#003082] sm:text-5xl lg:text-[3.4rem]">
                Kelola <span className="text-[#0dcdb8]">Meja, Resep,</span> dan Pesanan
                Tanpa Ribet
              </h1>

              <p className="hero-anim mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Solusi Point of Sale terintegrasi untuk efisiensi operasional kafe,
                restoran, dan ritel modern dalam satu platform web dan Android.
              </p>

              <div className="hero-anim mt-7 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-xl bg-[#003082] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#003082]/15 transition-all hover:bg-[#00225d]"
                >
                  Login &amp; Mulai Kelola
                </Link>
                <Link
                  href="resikpos.apk"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#003082]/15 bg-white px-6 py-3.5 text-sm font-bold text-[#003082] transition-all hover:border-[#003082] hover:bg-slate-50"
                >
                  <span>Unduh Aplikasi Android</span>
                  <span className="rounded-md bg-[#0dcdb8]/20 px-1.5 py-0.5 text-[11px] font-bold text-[#003082]">
                    APK
                  </span>
                </Link>
              </div>
            </div>

            {/* Real 4:3 Landscape iPad Showcase with Outward Floating Badges */}
            <div className="relative mx-auto mt-12 max-w-[1220px]">
              <div ref={mockupRef} className="mx-auto max-w-[780px] lg:min-h-[600px]">
                <IpadFrame urlLabel="localhost">
                  <CashierScreen />
                </IpadFrame>
              </div>

              {/* Floating badges positioned cleanly outside the bezel on xl desktop */}
              {FLOATING_BADGES.map((badge) => (
                <div
                  key={`float-${badge.title}`}
                  className={`hero-badge hidden xl:flex xl:absolute xl:w-48 xl:flex-col xl:items-center xl:rounded-2xl xl:border xl:border-[#0dcdb8]/45 xl:bg-white/95 xl:p-3.5 xl:text-center xl:shadow-lg xl:shadow-[#003082]/10 xl:backdrop-blur-sm ${badge.positionClass}`}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0dcdb8] text-white shadow-xs">
                    {badge.icon}
                  </div>
                  <h2 className="mt-2 text-xs font-bold text-[#003082]">
                    {badge.title}
                  </h2>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {badge.description}
                  </p>
                </div>
              ))}

              {/* Responsive badge grid below iPad on mobile / tablet / lg */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 xl:hidden">
                {FLOATING_BADGES.map((badge) => (
                  <div
                    key={`grid-${badge.title}`}
                    className="hero-badge flex flex-col items-center rounded-2xl border border-[#0dcdb8]/35 bg-white p-5 text-center shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0dcdb8] text-white">
                      {badge.icon}
                    </div>
                    <h2 className="mt-2.5 text-sm font-bold text-[#003082]">
                      {badge.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {badge.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section — Interactive Sliding Carousel */}
        <FeaturesSection />

        {/* Pricing Section — Skema Harga Berlangganan + Validasi Akun */}
        <PricingSection />

        {/* How It Works Section — Interactive Animated Video Demo */}
        <HowItWorksSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#003082]/10 bg-white py-12 text-center text-xs text-slate-500">
        <p>© 2026 SukaResik Solution • ResikPOS Digital Ecosystem</p>
      </footer>
    </div>
  );
}
