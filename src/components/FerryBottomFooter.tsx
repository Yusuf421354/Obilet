export default function FerryBottomFooter() {
  return (
    <footer className="bg-[#f9f9f9] text-[#333] py-12 px-4 text-sm">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Feribot Bileti */}
        <div>
          <h4 className="font-bold mb-3">Feribot Bileti</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Ucuz Feribot Bileti</a></li>
            <li><a href="#" className="hover:underline">Feribot Firmaları</a></li>
            <li><a href="#" className="hover:underline">Limanlar</a></li>
            <li><a href="#" className="hover:underline">Feribot Bileti Kampanyaları</a></li>
          </ul>
        </div>

        {/* obilet */}
        <div>
          <h4 className="font-bold mb-3">obilet</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Otobüs Bileti</a></li>
            <li><a href="#" className="hover:underline">Uçak Bileti</a></li>
            <li><a href="#" className="hover:underline">Otel Rezervasyonu</a></li>
            <li><a href="#" className="hover:underline">Araç Kiralama</a></li>
            <li><a href="#" className="hover:underline">Hakkımızda</a></li>
            <li><a href="#" className="hover:underline">KVKK Aydınlatma Metni</a></li>
            <li><a href="#" className="hover:underline">Bilgi Toplumu Hizmetleri</a></li>
            <li><a href="#" className="hover:underline">Çerez Politikası</a></li>
            <li><a href="#" className="hover:underline">Feribot Kullanım Koşulları</a></li>
            <li><a href="#" className="hover:underline">Ödüllerimiz</a></li>
            <li><a href="#" className="hover:underline">Yardım ve İletişim</a></li>
            <li><a href="#" className="hover:underline">Bilet Sorgulama</a></li>
            <li><a href="#" className="hover:underline">Araç Kiralama Şirketleri</a></li>
            <li><a href="#" className="hover:underline">İstanbul Araç Kiralama</a></li>
          </ul>
        </div>

        {/* Mobil Uygulamalar */}
        <div>
          <h4 className="font-bold mb-3">Mobil Uygulamalar</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">App Store</a></li>
            <li><a href="#" className="hover:underline">Google Play</a></li>
            <li><a href="#" className="hover:underline">AppGallery</a></li>
          </ul>
        </div>

        {/* Sosyal Medya */}
        <div>
          <h4 className="font-bold mb-3">Bizi Takip Edin</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Twitter</a></li>
            <li><a href="#" className="hover:underline">Facebook</a></li>
            <li><a href="#" className="hover:underline">Instagram</a></li>
            <li><a href="#" className="hover:underline">obilet Blog</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
