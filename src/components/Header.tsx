// src/components/Header.tsx
import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-red-600 text-white px-6 py-4">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Sol Logo */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="text-3xl font-bold cursor-pointer">
            obilet
          </Link>
        </div>

        {/* Menü */}
        <nav className="hidden md:flex space-x-6 text-sm">
          <Link
            href="/"
            className="flex items-center gap-1 font-semibold border-b-2 border-white"
          >
            🚍 Otobüs
          </Link>
          <Link
            href="/flight"
            className="flex items-center gap-1 hover:underline"
          >
            ✈️ Uçak
          </Link>
          <Link
            href="/hotel"
            className="flex items-center gap-1 hover:underline"
          >
            🛏️ Otel
          </Link>
          <Link
            href="/car"
            className="flex items-center gap-1 hover:underline"
          >
            🚗 Araç
          </Link>
          <Link
            href="/ferry"
            className="flex items-center gap-1 hover:underline"
          >
            ⛴️ Feribot
          </Link>
        </nav>

        {/* Sağ kısım */}
        <div className="hidden md:flex items-center space-x-4 text-sm">
          <span className="cursor-pointer">🇹🇷 TRY</span>
          <span className="cursor-pointer">Yardım</span>
         <Link href="/travel-inquiry">
         <span className="cursor-pointer">Seyahat Sorgula</span>
          </Link>

          <Link href="/login" className="cursor-pointer font-semibold">
            Üye Girişi
          </Link>
        </div>
      </div>
    </header>
  );
}
