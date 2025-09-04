"use client";

import React, { useState } from "react";

const faqData = [
  {
    question: "Obilet ile nasıl araç kiralarım?",
    answer:
      "Obilet üzerinden araç kiralamak için öncelikle seyahat tarihlerinizi ve lokasyonunuzu seçerek arama yapmanız gerekir. Ardından listelenen araçlar arasından seçim yaparak rezervasyon işlemini tamamlayabilirsiniz.",
  },
  {
    question: "Obilet araç kiralama hizmeti güvenli mi?",
    answer:
      "Evet, Obilet sektördeki güvenilir araç kiralama firmaları ile çalışır. Tüm firmalar lisanslıdır ve müşteri memnuniyeti odaklı hizmet sunar.",
  },
  {
    question: "Obilet üzerinden yapılan araç kiralama iptali mümkün mü?",
    answer:
      "Evet, kiralama şartlarına göre belirli süre öncesinde iptal işlemi gerçekleştirilebilir. Detaylar rezervasyon sırasında görüntülenebilir.",
  },
  {
    question: "Obilet'te hangi segment araçlar kiralanabilir?",
    answer:
      "Ekonomik, orta sınıf, SUV, lüks ve daha birçok segmentte araç seçenekleri Obilet üzerinden kiralanabilir.",
  },
  {
    question:
      "Obilet araç kiralama hizmeti ile kampanya ve indirimlerden nasıl yararlanabilirim?",
    answer:
      "Anasayfadaki kampanyalar bölümünden aktif kampanyaları takip edebilir, rezervasyon sırasında uygun promosyonları uygulayabilirsiniz.",
  },
];

const CarFAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-8">
          Sıkça Sorulan Sorular
        </h2>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-md bg-white shadow-sm"
            >
              <button
                className="w-full flex justify-between items-center p-4 text-left text-gray-800 font-medium"
                onClick={() => toggleIndex(index)}
              >
                {item.question}
                <span>{activeIndex === index ? "−" : "+"}</span>
              </button>
              {activeIndex === index && (
                <div className="px-4 pb-4 text-sm text-gray-600">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarFAQ;
