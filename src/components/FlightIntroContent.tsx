export default function FlightIntroContent() {
  return (
    <section className="bg-white py-10">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Mükemmel Müşteri Memnuniyeti
          </h2>
          <p className="text-sm text-gray-600 mb-2">
            2024 yılında Türkiye’nin en büyük müşteri memnuniyeti ölçüm platformu Şikayetvar tarafından “En İyi Müşteri Deneyimi” ödülüne layık görüldük. Mobil uygulamamız ile dilediğiniz zaman uçak bileti alabilir, değişiklik ve iade işlemlerinizi kolayca yapabilirsiniz.
          </p>
          <ul className="text-sm text-gray-600 list-disc pl-5 mt-3 space-y-1">
            <li>5 Milyon Aylık Kullanıcı</li>
            <li>Uygulama ile Anında Biletleme</li>
            <li>En Avantajlı Kampanyaları Kaçırmayın</li>
          </ul>
          <div className="flex items-center gap-3 mt-4">
            <img src="/images/appstore.png" alt="App Store" className="h-10" />
            <img src="/images/googleplay.png" alt="Google Play" className="h-10" />
            <img src="/images/appgallery.png" alt="App Gallery" className="h-10" />
          </div>
        </div>
        <div>
          <img src="/images/phone-showcase.png" alt="App Showcase" className="w-full max-w-xs mx-auto md:mx-0" />
        </div>
      </div>
    </section>          
  );
}
