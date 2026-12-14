"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animasi teks masuk secara halus
      gsap.from(".hero-anim", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Animasi mockup HP/Tablet condong ke posisi pas saat discroll
      if (mockupRef.current) {
        gsap.fromTo(
          mockupRef.current,
          { rotate: 6, y: 50, opacity: 0 },
          {
            rotate: 3,
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
          },
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-[#003082] font-(family-name:--font-arimo) selection:bg-[#0dcdb8] selection:text-slate-950 overflow-x-hidden">
      {/* Navbar Sederhana */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-50/90 border-b border-[#003082]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/icon.png"
              alt="ResikPOS Logo"
              width={36}
              height={36}
              className="object-contain"
            />
            {/* <span className="text-xl font-bold tracking-tight text-[#003082]">
              Resik<span className="text-[#0dcdb8]">POS</span>
            </span> */}
          </div>
          <div className="flex items-center gap-10">
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#features" className="hover:text-[#003082] transition-colors">
                Features
              </a>
              <a href="#pricing" className="hover:text-[#003082] transition-colors">
                Pricing
              </a>
              <a href="#how-it-works" className="hover:text-[#003082] transition-colors">
                How It Works
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <Link
                href="resikpos.apk"
                className="text-[#003082] font-bold text-sm hover:text-[#0dcdb8] transition-colors"
              >
                Get App
              </Link>
              <Link
                href="/login"
                className="px-6 py-2.5 text-white bg-[#003082] hover:bg-[#00225d] font-bold text-sm rounded-xl transition-all shadow-md shadow-[#003082]/10"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="w-full h-screen"></div>

      {/* Footer */}
      <footer className="py-12 border-t border-[#003082]/10 text-center text-xs text-slate-500 bg-white">
        <p>© 2026 SukaResik Solution • ResikPOS Digital Ecosystem</p>
      </footer>
    </div>
  );
}