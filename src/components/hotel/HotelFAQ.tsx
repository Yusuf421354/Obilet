"use client";
import React from "react";

const faqItems = [
  "Otel rezervasyonumu nasıl yapabilirim?",
  "Otele giriş yaparken yanımda bulundurmam gereken belgeler nelerdir?",
  "Otel rezervasyonumun tarihini değiştirebilir miyim?",
  "Obilet güvenli mi?",
  "Otel rezervasyonumu nasıl iptal edebilirim?",
  "Obilet otel indirim kodu nasıl kullanılır?",
];

export default function HotelFAQ() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Sıkça Sorulan Sorular
        </h2>

        <div className="space-y-4">
          {faqItems.map((question, index) => (
            <details
              key={index}
              className="border border-gray-200 rounded-md transition-all"
            >
              <summary className="cursor-pointer select-none px-4 py-3 font-medium text-gray-800 hover:bg-gray-50">
                {question}
              </summary>
              <div className="px-4 py-2 text-gray-600 text-sm">
                {/* İstersen her soruya açıklama ekleyebiliriz */}
                Bu sorunun cevabı yakında burada olacak.
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
