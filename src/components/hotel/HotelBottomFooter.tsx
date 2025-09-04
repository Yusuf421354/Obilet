// src/components/HotelBottomFooter.tsx
import {
  FaAppStoreIos,
  FaGooglePlay,
  FaTwitter,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import { SiHuawei } from "react-icons/si";

export default function HotelBottomFooter() {
  return (
    <footer className="bg-gray-100 text-gray-700 text-sm mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Column 1 */}
        <div>
          <h1 className="text-red-600 text-2xl font-bold mb-2">obilet</h1>
          <ul className="space-y-1">
            <li>Popüler Otel Bölgeleri</li>
            <li>Popüler Oteller</li>
            <li>Otel Temaları</li>
            <li>Otel Kampanyaları</li>
            <li>Otel Rezervasyonu</li>
            <li>Otel Rehberi</li>
            <li>En Uygun Oteller</li>
            <li>Otel SSS</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h2 className="font-semibold mb-2">Popüler Otel Zincirleri</h2>
          <ul className="space-y-1">
            <li>Dedeman Otelleri</li>
            <li>Hilton Otelleri</li>
            <li>Swiss Otelleri</li>
            <li>Mercure Otelleri</li>
            <li>Radisson Otelleri</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h2 className="font-semibold mb-2">obilet</h2>
          <ul className="space-y-1">
            <li>Otobüs Bileti</li>
            <li>Uçak Bileti</li>
            <li>Otel Rezervasyonu</li>
            <li>Araç Kiralama</li>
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
