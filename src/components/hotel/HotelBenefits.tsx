"use client";
import React from "react";

const benefits = [
  {
    icon: "/benefit-icon-1.png", // public klasörüne yerleştirmeyi unutma
    title: "30.000'den fazla otel arasından seçim yapma imkanı",
  },
  {
    icon: "/benefit-icon-2.png",
    title: "Her rezervasyonunuzda birbirinden avantajlı indirimler",
  },
  {
    icon: "/benefit-icon-3.png",
    title: "7/24 ulaşabileceğiniz ödüllü müşteri hizmetleri desteği",
  },
];

export default function HotelBenefits() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          Avantajlı Tatil İçin Uygun Otel Fiyatları
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-50 border rounded-xl flex flex-col items-center text-center px-6 py-8 shadow-sm hover:shadow-md transition"
            >
              <img
                src={benefit.icon}
                alt=""
                className="w-12 h-12 mb-4 object-contain"
              />
              <p className="text-sm font-medium text-gray-800">{benefit.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
