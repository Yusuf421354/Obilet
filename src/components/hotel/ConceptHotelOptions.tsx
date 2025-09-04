"use client";
import React from "react";
import { Hotel, Heart, Mountain, Sun, Leaf, Bed, Users, Landmark } from "lucide-react";

const concepts = [
  { label: "Erken Rezervasyon Oteli", icon: <Hotel size={20} /> },
  { label: "Balayı Oteli", icon: <Heart size={20} /> },
  { label: "Denize Sıfır Oteller", icon: <Sun size={20} /> },
  { label: "Tatil Köyü", icon: <Leaf size={20} /> },
  { label: "Butik Otel", icon: <Bed size={20} /> },
  { label: "Aile Oteli", icon: <Users size={20} /> },
  { label: "Şehir Oteli", icon: <Landmark size={20} /> },
  { label: "Bungalov Otelleri", icon: <Mountain size={20} /> },
];

export default function ConceptHotelOptions() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Konseptlere Göre Otel Seçenekleri
        </h2>

        <p className="text-gray-600 text-base mb-6 max-w-3xl">
          Antalya, Bodrum, Alanya, Kapadokya, Sapanca, Fethiye ve daha birçok
          gözde tatil destinasyonundaki en iyi otelleri keşfedin. Bölgelere özel kampanyalar
          ve sezon indirimleriyle erken rezervasyon avantajlarını kaçırmayın.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {concepts.map((item, index) => (
            <button
              key={index}
              className="flex items-center gap-2 border border-gray-200 hover:border-gray-400 text-sm px-4 py-2 rounded-lg transition bg-gray-50 hover:bg-gray-100"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-6">
          <button className="text-sm text-emerald-600 font-medium hover:underline">
            
          </button>
        </div>
      </div>
    </section>
  );
}
