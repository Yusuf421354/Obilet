"use client";

import React from "react";


const hotelCampaigns = [
  {
    id: 1,
    title: "Otelde konaklama yapana uçak biletinde 175 TL indirim!",
    date: "31 Aralık 2025’e kadar geçerli",
    badge: "175 TL indirim!",
  },
  {
    id: 2,
    title: "Uçak bileti alana otelde 300 TL indirim!",
    date: "31 Aralık 2025’e kadar geçerli",
    badge: "300 TL indirim!",
  },
  {
    id: 3,
    title: "Otobüs bileti alana otelde 300 TL indirim!",
    date: "31 Aralık 2025’e kadar geçerli",
    badge: "300 TL indirim!",
  },
  {
    id: 4,
    title: "Turkcell Platinum’a özel 7.500 TL’ye varan indirim!",
    date: "31 Aralık 2025’e kadar geçerli",
    badge: "7.500 TL’ye varan indirim!",
  },
];

export default function OtelInfoSection() {
  return (
    <section className="bg-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Obilet’e özel fırsatlar</h2>
          <button className="text-sm text-green-600 border border-green-600 px-3 py-1 rounded hover:bg-green-50">
            Tüm Kampanyalar
          </button>
        </div>

        <div className="relative">
          <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-2">
            {hotelCampaigns.map((item) => (
              <div
                key={item.id}
                className="min-w-[280px] bg-gray-100 p-4 rounded shadow-sm border hover:shadow-md transition"
              >
                <div className="text-sm text-red-600 font-bold mb-2">
                  {item.badge}
                </div>
                <p className="text-sm text-gray-800">{item.title}</p>
                <p className="text-xs text-gray-500 mt-2">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
