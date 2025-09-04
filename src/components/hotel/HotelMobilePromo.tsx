"use client";
import React from "react";

export default function HotelMobilePromo() {
  return (
    <section className="bg-[#f8f9fa] py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Sol Kutu */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Müşterilerimizin memnuniyeti bizim için önemli
          </h3>
          <p className="text-gray-600 text-sm">
            Google Play ve App Store kullanıcılarının oylamalarıyla 4,7 puan
          </p>
          <div className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</div>
          <div className="flex gap-4">
            <img
              src="/app-store-badge.svg"
              alt="App Store"
              className="h-10 cursor-pointer"
            />
            <img
              src="/google-play-badge.svg"
              alt="Google Play"
              className="h-10 cursor-pointer"
            />
          </div>
        </div>

        {/* Sağ Kutu */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center text-center">
          <img
            src="/deloitte-logo.png"
            alt="Deloitte"
            className="h-10 mb-4"
          />
          <p className="text-sm text-gray-700 max-w-xs">
            Obilet, Deloitte Teknoloji Fast 50 Türkiye 2021 Programı’nda yer aldı.
          </p>
        </div>
      </div>
    </section>
  );
}
