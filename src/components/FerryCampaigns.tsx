// components/FerryCampaigns.tsx
"use client";

import { useState } from "react";


const campaignCards = [
  {
    title: "300 TL net indirim!",
    subtitle: "Uçak bileti dahil otel rezervasyonunda indirim",
    validUntil: "31 Aralık 2025'e kadar geçerli",
    tag: "Uçak | Otel",
  },
  {
    title: "300 TL net indirim!",
    subtitle: "Otobüs bileti dahil otel rezervasyonunda indirim",
    validUntil: "31 Aralık 2025'e kadar geçerli",
    tag: "Otobüs | Otel",
  },
  {
    title: "175 TL net indirim!",
    subtitle: "Otel rezervasyonunda uçuş biletiyle indirim",
    validUntil: "31 Aralık 2025'e kadar geçerli",
    tag: "Otel | Uçak",
  },
  {
    title: "3.000 TL'ye varan fırsatlar",
    subtitle: "Araç kiralamada yaz’a özel fırsatlar",
    validUntil: "31 Ağustos 2025'e kadar geçerli",
    tag: "Araç",
  },
];

export default function FerryCampaigns() {
  const [selectedCategory, setSelectedCategory] = useState("Öne Çıkan");

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Obilet’e özel fırsatlar</h2>
        <button className="text-sm text-green-600 font-medium border border-green-600 px-3 py-1 rounded hover:bg-green-50">
          Tüm Kampanyalar
        </button>
      </div>

      {/* Kartlar */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {campaignCards.map((card, index) => (
          <div
            key={index}
            className="min-w-[280px] bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
          >
            <p className="text-xs text-gray-400 mb-2">{card.tag}</p>
            <p className="text-lg font-semibold text-red-600">{card.title}</p>
            <p className="text-sm text-gray-600 mt-1">{card.subtitle}</p>
            <p className="text-xs text-gray-400 mt-2">{card.validUntil}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
