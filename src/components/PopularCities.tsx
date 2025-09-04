// src/components/PopularCities.tsx
import React from "react";

const cities = [
  { from: "İstanbul", to: "Ankara" },
  { from: "İzmir", to: "Antalya" },
  { from: "Bursa", to: "Adana" },
  { from: "Konya", to: "Gaziantep" },
  { from: "Eskişehir", to: "Trabzon" },
  { from: "Samsun", to: "Mersin" },
];

export default function PopularCities() {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Popüler Otobüs Biletleri</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {cities.map((route, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow hover:shadow-md transition-all border"
            >
              <p className="text-lg font-medium text-gray-700">
                {route.from} → {route.to}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
