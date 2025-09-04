"use client";
import React from "react";
import Image from "next/image";

const destinations = [
  {
    name: "Kıbrıs",
    image: "/images/hotel/cyprus.jpg",
  },
  {
    name: "Dubai",
    image: "/images/hotel/dubai.jpg",
  },
  {
    name: "Belgrad",
    image: "/images/hotel/belgrade.jpg",
  },
  {
    name: "Amsterdam",
    image: "/images/hotel/amsterdam.jpg",
  },
  {
    name: "Şarm El Şeyh",
    image: "/images/hotel/sharm.jpg",
  },
];

export default function PopularInternationalDestinations() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Popüler Yurt Dışı Destinasyonları
        </h2>

        {/* Kartlar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
          {destinations.map((item) => (
            <div key={item.name} className="rounded-xl overflow-hidden shadow-md group cursor-pointer transition hover:shadow-lg">
              <div className="relative h-40 w-full">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>
              <div className="p-3 bg-white text-center font-semibold text-sm">
                {item.name}
              </div>
            </div>
          ))}
        </div>

        {/* Açıklama */}
        <div className="mt-8 text-gray-600 text-base leading-relaxed">
          Popüler yurt dışı destinasyonları arasında ise Türkiye’den vizesiz gidilebilen Karadağ, Arnavutluk ve Makedonya gibi Balkan ülkeleri bulunuyor.
          Bu ülkelerin yanı sıra Kıbrıs, Tayland, Hint Okyanusu’ndaki tropik adalar, Dubai, Amsterdam ve Viyana gibi şehirler de yurt dışı tatil destinasyonları arasında yer alıyor.
          <br /><br />
          Obilet ile yurt dışı otel rezervasyonunu hızlı ve kolay şekilde yapabilirsin. Gelişmiş filtreleme seçeneklerini kullanarak konaklamak istediğin lokasyonu, otelin sunduğu hizmetleri
          ve bütçene göre filtreleme sağlayabilirsin. Hayalindeki tatili en uygun otel seçenekleriyle planla, yurt dışında konforlu bir tatil keyfi yaşa.
        </div>
      </div>
    </section>
  );
}
