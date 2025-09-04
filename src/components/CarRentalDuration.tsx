import React from "react";

const CarRentalDuration = () => {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-8">
          Araç Kiralama Süreni Sen Belirle
        </h2>

        <div className="space-y-8">
          {/* Aylık Kiralama */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Aylık Araç Kiralama</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              obilet uzun dönem araç kiralama ihtiyacın için sana pratik çözümler sunuyor. 
              Bütçen dahilinde çok farklı ve güvenilir araç kiralama firması bulunurken 
              dilediğin aracı sana en uygun lokasyonda bulabilir, uzun süreli kiralamalarda 
              avantajlı fiyatlarla bu araçları seçebilirsin.
            </p>
          </div>

          {/* Günlük Kiralama */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Günlük Araç Kiralama</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              obilet kısa süreli araç ihtiyacın varsa hızlıca günlük kiralama yapmanı sağlar. 
              İster tatilde ister iş seyahatinde olun, ihtiyacına göre günlük kiralama seçeneğiyle 
              araç bulmak oldukça kolaydır. Anlık ihtiyaçlara yönelik hızlı çözümler için idealdir.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarRentalDuration;
