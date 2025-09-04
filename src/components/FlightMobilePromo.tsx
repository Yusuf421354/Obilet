"use client";

export default function FlightMobilePromo() {
  return (
    <section className="bg-white py-10">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
        {/* Müşteri Memnuniyeti */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-2 text-[#EF2C2C]">
            Mükemmel Müşteri Memnuniyeti
          </h3>
          <p className="text-sm text-gray-700 mb-4">
            2024 yılında Türkiye’nin en büyük müşteri memnuniyeti ölçüm platformu Şikayetvar tarafından 23 sektörde düzenlenen A.C.E Awards (Achievement in Customer Excellence) kapsamında En İyi Müşteri Deneyimi Sunan Marka ödülünü kazandık!
          </p>
          <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1 mb-4">
            <li>5 Milyon Aylık Kullanıcı</li>
            <li>Uygulamayla Bilet Alma Kolaylığı</li>
            <li>En Uygun Uçak Biletleri</li>
            <li>Çağrı Hattı ve Canlı Destek Hizmeti</li>
          </ul>
          <div className="flex items-center gap-4">
            <img src="/flight/şikayetvar-logo.png" alt="Şikayetvar" className="h-6" />
            <img src="/flight/app-store.png" alt="App Store" className="h-8" />
            <img src="/flight/google-play.png" alt="Google Play" className="h-8" />
            <img src="/flight/app-gallery.png" alt="App Gallery" className="h-8" />
          </div>
        </div>

        {/* Deloitte Fast 50 */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-2 text-[#EF2C2C]">
            Deloitte Technology Fast 50™ Türkiye Listesindeyiz!
          </h3>
          <p className="text-sm text-gray-700 mb-4">
            Deloitte, Türkiye’nin en hızlı büyüyen ilk 50 teknoloji şirketini sıraladığı Deloitte Technology Fast 50™ Türkiye 2023 listesinde bir kez daha yer aldık.
          </p>
          <div className="flex items-center gap-6">
            <img src="/flight/deloitte-chart.png" alt="Deloitte Chart" className="h-24" />
            <img src="/flight/obilet-app-phone.png" alt="Obilet App" className="h-32" />
          </div>
          <div className="flex items-center gap-4 mt-4">
            <img src="/flight/app-store.png" alt="App Store" className="h-8" />
            <img src="/flight/google-play.png" alt="Google Play" className="h-8" />
            <img src="/flight/app-gallery.png" alt="App Gallery" className="h-8" />
          </div>
        </div>
      </div>
    </section>
  );
}
