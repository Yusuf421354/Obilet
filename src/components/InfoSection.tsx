// src/components/InfoSection.tsx
import React from "react";

export default function InfoSection() {
  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-8">
          Türkiye'nin Önde Gelen <span className="text-red-600">Otobüs Bileti</span> Sitesi
        </h2>

        {/* 4 Kart: Hizmet Avantajları */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              title: "7/24 Müşteri Hizmetleri",
              desc: "Tüm işlemlerinizde 7/24 yanınızda.",
              icon: "🕓"
            },
            {
              title: "Güvenli Ödeme",
              desc: "İster online, ister ofisten güvenli ödeme.",
              icon: "🔒"
            },
            {
              title: "Bütçe Dostu",
              desc: "Uygun fiyatlarla otobüs bileti alabilirsiniz.",
              icon: "💳"
            },
            {
              title: "Seçkin Firmalar",
              desc: "Yüzlerce firma arasından karşılaştırma imkanı.",
              icon: "🚌"
            }
          ].map((item, i) => (
            <div key={i} className="bg-white shadow rounded p-6 text-left">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Orta Başlık */}
        <h3 className="text-xl font-semibold mb-8">Otobüs Bileti için Obilet</h3>

        {/* Alt 2 Bilgi Kutusu */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-bold text-lg mb-2">Mükemmel Müşteri Memnuniyeti</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>5 Milyon Aşkın Kullanıcı</li>
              <li>Biletini Anında Alma Kolaylığı</li>
              <li>Cepten Her An Canlı Destek</li>
              <li>Uygulama Şimdi Ücretsiz</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-bold text-lg mb-2">Deloitte Technology Fast 50 Listesindeyiz!</h4>
            <p className="text-sm text-gray-700">
              Türkiye’nin en hızlı büyüyen 50 teknoloji şirketinden biri olarak Deloitte listesinde yer aldık.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
