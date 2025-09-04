"use client";
import React from "react";

export default function EarlyBookingAndEasyStay() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-5xl mx-auto px-4 space-y-10">
        {/* Erken Rezervasyon */}
        <div>
          <h3 className="text-xl md:text-2xl font-bold mb-3">
            Erken Rezervasyon Otelleri ile Daha Avantajlı Yaz Tatili
          </h3>
          <p className="text-gray-600 text-base leading-relaxed">
            Yaz tatilini planlarken erken rezervasyon fırsatlarından yararlanmak,
            bütçeni korumak için daha iyi bir tercih olabilir. Yaz sezonu öncesinde yapılan rezervasyonlarla,
            denize sıfır konumdaki tatil köyleri, all inclusive oteller ve şehir otelleri de uygun fiyatlarla
            doluluk oluşmadan seçebilme imkanın bulunabilir. Bu sayede popüler Akdeniz ve Ege tatil bölgelerinde
            hayalindeki tatile daha ekonomik koşullarla planlama imkanı bulabilirsin.
            Erken rezervasyon, hem konfor hem de bütçeni uygun bir yaz tatili planlamak için değerlendirebilecek etkili bir seçenek olarak öne çıkar.
          </p>
        </div>

        {/* Kolay Konaklama */}
        <div>
          <h3 className="text-xl md:text-2xl font-bold mb-3">
            Kolay ve Hızlı Konaklama Seçenekleri
          </h3>
          <p className="text-gray-600 text-base leading-relaxed">
            Yaz tatilini ayıran kısa, kısa hafta sonu kaçamakları için bungalov ve butik oteller;
            doğayla iç içe huzurlu ortamlar sunar. Şehir merkezinde pratik konaklama arayanlar ise apart oteller
            ya da şehir oteli seçeneklerini göz önünde bulundurabilir.
          </p>
        </div>
      </div>
    </section>
  );
}
