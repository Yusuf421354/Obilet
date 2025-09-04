"use client";
import React from "react";

const hotels = [
  {
    image: "/hotel-1.jpg",
    name: "Divaisib Termal Hotel & Spa",
    rating: "7.9",
    tag: "İyi",
    location: "Kozaklı, Nevşehir",
  },
  {
    image: "/hotel-2.jpg",
    name: "Çamlık 87 Hotel Ayvalık",
    rating: "8.3",
    tag: "Çok İyi",
    location: "Ayvalık, Balıkesir",
  },
  {
    image: "/hotel-3.jpg",
    name: "Simisso Hotel",
    rating: "7.9",
    tag: "İyi",
    location: "İlkadım, Samsun",
  },
  {
    image: "/hotel-4.jpg",
    name: "Mençuna Konakları",
    rating: "8.7",
    tag: "Müthiş",
    location: "Arhavi, Artvin",
  },
];

export default function HotelDiscounts() {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          İndirimli Otel Fırsatları
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {hotels.map((hotel, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow hover:shadow-md transition"
            >
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-sm">{hotel.name}</h3>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-green-600 font-bold">{hotel.rating}</span>
                  <span>{hotel.tag}</span>
                </div>
                <p className="text-sm text-gray-500">{hotel.location}</p>
                <button className="mt-2 px-4 py-2 bg-emerald-600 text-white text-sm rounded hover:bg-emerald-700 w-full">
                  Oteli İncele
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
