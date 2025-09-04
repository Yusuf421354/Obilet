"use client";
import React from "react";

const regions = [
  { name: "İstanbul", hotelCount: 320 },
  { name: "Antalya", hotelCount: 285 },
  { name: "İzmir", hotelCount: 190 },
  { name: "Muğla", hotelCount: 170 },
  { name: "Ankara", hotelCount: 140 },
  { name: "Kapadokya", hotelCount: 90 },
  { name: "Bursa", hotelCount: 75 },
  { name: "Trabzon", hotelCount: 60 },
];

export default function PopularHotelRegions() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Popüler Otel Bölgeleri
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {regions.map((region, index) => (
            <div
              key={index}
              className="bg-gray-50 hover:bg-gray-100 transition p-4 rounded-lg shadow-sm cursor-pointer"
            >
              <h3 className="font-semibold text-lg">{region.name}</h3>
              <p className="text-sm text-gray-500">{region.hotelCount}+ otel</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
