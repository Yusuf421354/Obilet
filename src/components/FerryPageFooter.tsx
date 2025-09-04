import { FaApple, FaGooglePlay, FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";
import { SiHuawei } from "react-icons/si";
import { MdLock, MdFlashOn, MdAttachMoney } from "react-icons/md";

export default function FerryPageFooter() {
  return (
    <footer className="bg-gray-100 py-12 px-4 mt-12 text-sm text-gray-700">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Feribot Bileti */}
        <div>
          <h4 className="font-semibold mb-3 text-gray-800">Feribot Bileti</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Ucuz Feribot Bileti</a></li>
            <li><a href="#" className="hover:underline">Feribot Firmaları</a></li>
            <li><a href="#" className="hover:underline">Limanlar</a></li>
            <li><a href="#" className="hover:underline">Feribot Bileti Kampanyaları</a></li>
          </ul>
        </div>

        {/* obilet Info */}
        <div>
          <h4 className="flex items-center gap-2 font-semibold mb-3 text-gray-800">
            <MdFlashOn /> Hızlı
          </h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Otobüs Bileti</a></li>
            <li><a href="#" className="hover:underline">Uçak Bileti</a></li>
            <li><a href="#" className="hover:underline">Otel Rezervasyonu</a></li>
            <li><a href="#" className="hover:underline">Araç Kiralama</a></li>
            <li><a href="#" className="hover:underline">Hakkımızda</a></li>
            <li><a href="#" className="hover:underline">Yardım ve İletişim</a></li>
            <li><a href="#" className="hover:underline">Bilet Sorgulama</a></li>
          </ul>
        </div>

        {/* Güvenilir */}
        <div>
          <h4 className="flex items-center gap-2 font-semibold mb-3 text-gray-800">
            <MdLock /> Güvenilir
          </h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">KVKK Aydınlatma Metni</a></li>
            <li><a href="#" className="hover:underline">Çerez Politikası</a></li>
            <li><a href="#" className="hover:underline">Feribot Kullanım Koşulları</a></li>
            <li><a href="#" className="hover:underline">Ödüllerimiz</a></li>
            <li><a href="#" className="hover:underline">Bilgi Toplumu Hizmetleri</a></li>
          </ul>
        </div>

        {/* Mobil ve Sosyal */}
        <div>
          <h4 className="flex items-center gap-2 font-semibold mb-3 text-gray-800">
            <MdAttachMoney /> Ekonomik
          </h4>
          <div className="mb-4">
            <p className="font-medium mb-2">Mobil Uygulamalar</p>
            <div className="flex items-center gap-4 text-xl">
              <FaApple />
              <FaGooglePlay />
              <SiHuawei />
            </div>
          </div>
          <div>
            <p className="font-medium mb-2">Bizi Takip Edin</p>
            <div className="flex items-center gap-4 text-xl">
              <FaTwitter />
              <FaFacebookF />
              <FaInstagram />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
