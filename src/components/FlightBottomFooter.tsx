// src/components/FlightBottomFooter.tsx

export default function FlightBottomFooter() {
  return (
    <div className="bg-white border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-6 text-sm text-gray-700">
        <div>
          <h4 className="font-semibold mb-2">Uçak Bileti</h4>
          <ul className="space-y-1">
            <li>Uçak Uçak Bileti</li>
            <li>Uçak Seferleri</li>
            <li>Uçuş Noktaları</li>
            <li>Yurt İçi Uçak Seferleri</li>
            <li>Havayolları</li>
            <li>Kampanyalar</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Popüler Havayolları</h4>
          <ul className="space-y-1">
            <li>THY</li>
            <li>Pegasus</li>
            <li>SunExpress</li>
            <li>AJet</li>
            <li>Air Serbia</li>
            <li>Uzbekistan Airways</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">obilet</h4>
          <ul className="space-y-1">
            <li>Otobüs Bileti</li>
            <li>Otel Rezervasyonu</li>
            <li>Araç Kiralama</li>
            <li>Feribot Bileti</li>
            <li>Hakkımızda</li>
            <li>Kariyer</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Mobil Uygulamalar</h4>
          <ul className="space-y-1">
            <li>📱 App Store</li>
            <li>📱 Google Play</li>
            <li>📱 AppGallery</li>
          </ul>
          <h4 className="font-semibold mt-4 mb-2">Bizi Takip Edin</h4>
          <ul className="space-y-1">
            <li>🐦 Twitter</li>
            <li>📘 Facebook</li>
            <li>📸 Instagram</li>
            <li>✍️ obilet Blog</li>
          </ul>
        </div>
      </div>

      <div className="border-t py-4 text-xs text-center text-gray-500">
        <p>
          Obilet.com Turizm Seyahat Acentası (TÜRSAB Belge No: 9883) <br />
          Biletall Turizm Seyahat Acentası (TÜRSAB Belge No: 4443) | (IATA Üyelik
          No: 88214125)
        </p>
        <p className="mt-2">Türkiye’nin güvenilir otobüs ve uçak bileti platformu</p>
      </div>
    </div>
  );
}
