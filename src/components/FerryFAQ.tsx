"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Feribot biletimi iptal edebilir miyim?",
    answer:
      "Feribot biletinizi, sefer saatinden önce ilgili firmanın iptal koşullarına göre iptal edebilirsiniz.",
  },
  {
    question: "Feribot seferlerinde evcil hayvan ile seyahat edebilir miyim?",
    answer:
      "Bazı firmalar evcil hayvan taşımaya izin verir. Detaylı bilgi için sefer detaylarını inceleyiniz.",
  },
  {
    question: "Feribot biletimi değiştirebilir miyim?",
    answer:
      "Feribot biletinizin değişimi, firmaya ve bilet koşullarına göre mümkündür. Müşteri hizmetlerinden destek alabilirsiniz.",
  },
  {
    question: "Sefer saatine ne kadar süre kala bilet alabilirim?",
    answer:
      "Çoğu firma sefer saatinden en az 1 saat öncesine kadar online bilet satışına devam etmektedir.",
  },
];

export default function FerryFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-xl font-semibold mb-6 text-center">Sıkça Sorulan Sorular</h2>
      <div className="bg-white rounded-md shadow divide-y">
        {faqs.map((item, index) => (
          <div
            key={index}
            className="cursor-pointer px-4 py-3"
            onClick={() => toggle(index)}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{item.question}</span>
              <span>{openIndex === index ? "−" : "+"}</span>
            </div>
            {openIndex === index && (
              <p className="text-sm text-gray-600 mt-2">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
