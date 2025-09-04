"use client";

import { useState } from "react";

export default function FAQSection() {
  const faqs = [
    {
      question: "Obilet’te hangi otobüs firmaları bulunuyor?",
      answer: "Obilet’te Türkiye’nin dört bir yanına sefer düzenleyen birçok otobüs firması yer alır.",
    },
    {
      question: "Obilet’ten otobüs biletimi nasıl satın alabilirim?",
      answer: "Nereden-Nereye bilgilerini girerek, uygun seferleri görüntüleyip kolayca bilet satın alabilirsiniz.",
    },
    {
      question: "Obilet güvenli mi?",
      answer: "Evet, Obilet güvenli ödeme sistemleri ve kullanıcı bilgisi koruma altyapısıyla güvenlidir.",
    },
    {
      question: "Otobüs biletimi nasıl iptal ederim?",
      answer: "Bilet iptal işlemini, üye girişi yaptıktan sonra seyahat sorgulama kısmından gerçekleştirebilirsiniz.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold mb-6">Sıkça Sorulan Sorular</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border rounded shadow-sm bg-white">
              <button
                className="w-full text-left p-4 font-medium flex justify-between items-center"
                onClick={() => toggle(i)}
              >
                {faq.question}
                <span>{activeIndex === i ? "−" : "+"}</span>
              </button>
              {activeIndex === i && (
                <div className="p-4 text-sm text-gray-600 border-t">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
