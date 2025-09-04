import React from "react";

export default function FlightTextInfo() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      {/* Uçak Bileti Fiyatları */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Uçak Bileti Fiyatları</h2>
        <p className="text-gray-700 text-sm">
          Uçak bileti fiyatları seyahat tarihi, destinasyon ve havayolu
          şirketine göre değişiklik gösterebilir. En uygun uçak biletlerini
          bulmak için seyahatinizi önceden planlamanız ve farklı havayollarını
          karşılaştırmanız tavsiye edilir.
        </p>
      </div>

      {/* En Çok Uçak Yolculuğu Yapılan Şehirler */}
      <div>
        <h2 className="text-xl font-semibold mb-2">
          En Çok Uçak Yolculuğu Yapılan Şehirler
        </h2>
        <p className="text-gray-700 text-sm">
          İstanbul, Ankara, İzmir, Antalya ve Trabzon gibi şehirler hem yurt
          içi hem yurt dışı uçuşlarda en çok tercih edilen şehirler arasındadır.
        </p>
      </div>

      {/* Popüler Yurt Dışı Uçak Biletleri */}
      <div>
        <h2 className="text-xl font-semibold mb-2">
          Popüler Yurt Dışı Uçak Biletleri
        </h2>
        <p className="text-gray-700 text-sm">
          Almanya, Hollanda, Fransa, Suudi Arabistan ve İngiltere gibi ülkelere
          yapılan uçuşlar yoğun ilgi görüyor. Özellikle gurbetçilerin tercih
          ettiği bu destinasyonlar için sezonluk kampanyaları takip edebilirsiniz.
        </p>
      </div>

      {/* Ucuz Uçak Bileti Seçenekleri */}
      <div>
        <h2 className="text-xl font-semibold mb-2">
          Ucuz Uçak Bileti Seçenekleri
        </h2>
        <p className="text-gray-700 text-sm">
          Düşük bütçeli seyahat etmek isteyenler için Pegasus, AnadoluJet gibi
          havayolları uygun fiyatlı bilet seçenekleri sunmaktadır. Alternatif
          saat ve günlerde seyahat ederek ekstra tasarruf sağlayabilirsiniz.
        </p>
      </div>

      {/* Akıllı Seyahat Çözümleriyle Bütçenizi Koruyun */}
      <div>
        <h2 className="text-xl font-semibold mb-2">
          Akıllı Seyahat Çözümleriyle Bütçenizi Koruyun
        </h2>
        <p className="text-gray-700 text-sm">
          Mobil uygulamalar ve kampanya bildirimlerini takip ederek uçak biletlerinde
          indirimlerden ilk siz haberdar olun. Ayrıca erken rezervasyon fırsatlarını
          değerlendirerek bütçenizi koruyabilirsiniz.
        </p>
      </div>
    </section>
  );
}
