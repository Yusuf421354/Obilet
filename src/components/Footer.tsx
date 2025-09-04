// src/components/Footer.tsx
import {
  FaAppStoreIos,
  FaGooglePlay,
  FaTwitter,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import { SiHuawei } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 text-sm mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Column 1 */}
        <div>
          <h1 className="text-red-600 text-2xl font-bold mb-2">obilet</h1>
          <ul className="space-y-1">
            <li>Uygun Otobüs Biletleri</li>
            <li>Bilet Al</li>
            <li>Otobüs Seferleri</li>
            <li>Tüm Duraklar</li>
            <li>Otobüs Firmaları</li>
            <li>Otogarlar</li>
            <li>Otobüs Bileti Alma Rehberi</li>
            <li>Kampanyalar</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h2 className="font-semibold mb-2">Popüler Otobüs Firmaları</h2>
          <ul className="space-y-1">
            <li>VIP Uludağ Taşımacılık</li>
            <li>Dinar Turizm</li>
            <li>Yeni Özlem Adana</li>
            <li>Lüks Gümüşhane</li>
            <li>Öz Ermenek Turizm</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h2 className="font-semibold mb-2">obilet</h2>
          <ul className="space-y-1">
            <li>Uçak Bileti</li>
            <li>Otel Rezervasyonu</li>
            <li>Araç Kiralama</li>
            <li>Feribot Bileti</li>
            <li>Hakkımızda</li>
            <li>KVKK</li>
            <li>Yardım ve İletişim</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h2 className="font-semibold mb-2">Mobil Uygulamalar</h2>
          <div className="flex gap-3 text-xl mb-4">
            <FaAppStoreIos />
            <FaGooglePlay />
            <SiHuawei />
          </div>
          <h2 className="font-semibold mb-2">Bizi Takip Edin</h2>
          <div className="flex gap-3 text-xl">
            <FaTwitter />
            <FaFacebook />
            <FaInstagram />
          </div>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="border-t border-gray-300 text-center py-4 text-xs px-4">
        <p>
          Obilet.com Turizm Seyahat Acentası (TÜRSAB Belge No: 9883) | Biletall Turizm Seyahat Acentası (TÜRSAB Belge No: 4443)
        </p>
        <p>© {new Date().getFullYear()} Obilet.com</p>
      </div>
    </footer>
  );
}
