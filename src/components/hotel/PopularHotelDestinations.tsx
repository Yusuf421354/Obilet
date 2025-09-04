"use client";
import React from "react";
import Image from "next/image";

const destinations = [
  {
    name: "Bodrum",
    image: "/images/hotels/bodrum.jpg",
  },
  {
    name: "Marmaris",
    image: "/images/hotels/marmaris.jpg",
  },
  {
    name: "Çeşme",
    image: "/images/hotels/cesme.jpg",
  },
  {
    name: "Alaçatı",
    image: "/images/hotels/alacati.jpg",
  },
];

export default function PopularHotelDestinations() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Çok Tercih Edilen Otel Yerleri
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {destinations.map((item, index) => (
            <div key={index} className="rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
              <Image
                src={item.image}
                alt={item.name}
                width={400}
                height={250}
                className="w-full h-40 object-cover"
              />
              <div className="bg-white text-center py-3 font-semibold text-gray-800">
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
