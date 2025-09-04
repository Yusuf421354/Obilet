"use client";
import React from "react";
import { BedDouble, CalendarDays, CheckCircle } from "lucide-react";

export default function HotelBookingSteps() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        {/* Sol metin bölümü */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Otel Rezervasyonunun Pratik Yolu
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Obilet üzerinden Türkiye'nin ve dünyanın dört bir yanındaki otelleri
            karşılaştırabilir, bütçene ve zevkine uygun olanı kolayca seçerek
            rezervasyonunu güvenle oluşturabilirsin.
          </p>
        </div>

        {/* Sağ ikon kutuları */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl">
              <CalendarDays size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-base mb-1">Kolay Rezervasyon</h4>
              <p className="text-sm text-gray-600">
                Tarihleri seç, filtrele ve birkaç adımda otelini ayırt.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl">
              <BedDouble size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-base mb-1">Geniş Otel Seçeneği</h4>
              <p className="text-sm text-gray-600">
                Her bütçeye ve ihtiyaca uygun binlerce otel seçeneği.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl">
              <CheckCircle size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-base mb-1">Güvenli Ödeme</h4>
              <p className="text-sm text-gray-600">
                Ödemeni şeffaf ve güvenli şekilde tamamla.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
