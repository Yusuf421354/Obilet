// src/components/FlightFAQ.tsx

"use client";

import { useState } from "react";

const flightFaqs = [
  {
    question: "Ucuz uçak bileti nasıl alınır?",
    answer:
      "Ucuz uçak bileti almak için erken rezervasyon yapabilir, kampanyaları takip edebilir ve fiyat karşılaştırma araçlarını kullanabilirsiniz.",
  },
  {
    question: "Obilet uygun uçak bileti fiyatlarını nasıl sunuyor?",
    answer:
      "Obilet, birçok havayolu firmasının biletlerini tek çatı altında toplayarak size en uygun fiyatları karşılaştırma imkanı sunar.",
  },
  {
    question: "Uçak bileti alırken obilet hizmet bedeli alıyor mu?",
    answer:
      "Obilet üzerinden yapılan bazı bilet alımlarında hizmet bedeli alınabilir, bu bilgi ödeme sayfasında görüntülenir.",
  },
  {
    question: "Uçak bileti ne kadar önce alınır?",
    answer:
      "Genellikle uçuş tarihinden 3-4 hafta önce alınan biletler daha uygun fiyatlı olabilir.",
  },
  {
    question: "Uçak bileti alırken nelere dikkat edilir?",
    answer:
      "Uçuş saatleri, bagaj hakkı, aktarma durumu ve havayolu şirketi gibi kriterlere dikkat edilmelidir.",
  },
  {
    question: "Uçak bileti kampanyaları nasıl takip edilir?",
    answer:
      "Obilet’in kampanyalar sayfası ve mobil uygulamaları üzerinden anlık bildirimlerle kampanyaları takip edebilirsiniz.",
  },
  {
    question: "Son dakikada ucuz uçak bileti nasıl alınır?",
    answer:
      "Son dakika biletlerinde sınırlı kontenjan vardır, bu nedenle sık kontrol etmek ve hızlı karar vermek gerekir.",
  },
  {
    question:
      "Obilet’te aradığım tüm havayolları ve tüm uçuşları bulabilir miyim?",
    answer:
      "Evet, Obilet’te yurt içi ve yurt dışı birçok havayolunun seferlerini bulabilirsiniz.",
  },
  {
    question: "Obilet güvenilir mi?",
    answer:
      "Evet, Obilet TÜRSAB üyesidir ve milyonlarca kullanıcıya hizmet veren güvenilir bir seyahat platformudur.",
  },
];

export default function FlightFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <section className="max-w-4xl mx-auto my-12 px-4">
      <h2 className="text-2xl font-semibold text-center mb-6">Sıkça Sorulan Sorular</h2>
      <div className="space-y-4">
        {flightFaqs.map((faq, index) => (
          <div key={index} className="border rounded-lg">
            <button
              onClick={() => toggle(index)}
              className="w-full text-left px-4 py-3 flex justify-between items-center focus:outline-none"
            >
              <span className="font-medium">{faq.question}</span>
              <span>{openIndex === index ? "▲" : "▼"}</span>
            </button>
            {openIndex === index && (
              <div className="px-4 py-2 text-sm text-gray-600">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
