// components/FerryFeatures.tsx
import Image from "next/image";
import DeloitteImage from "@/public/deloitte.png"; // Örnek resim varsa kullan, yoksa kaldır
import ObiletAppImage from "@/public/obilet-app.png"; // Örnek resim varsa kullan, yoksa kaldır

export default function FerryFeatures() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-xl md:text-2xl font-semibold text-center mb-8">
        Feribot Bileti için <span className="text-red-600">Obilet!</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sol Kart */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-3">Mükemmel Müşteri Memnuniyeti</h3>
          <p className="text-sm text-gray-600 mb-4">
            2024 yılında Türkiye’nin en büyük müşteri memnuniyeti ölçüm platformu
            Şikayetvar tarafından 9.’su düzenlenen A.C.E (Achievement in Customer
            Excellence) Awards’ta üst üste 4. kez Elmas (Diamond) ödülünü kazandık!
          </p>

          <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
            <li>5 Milyon Aşkın Kullanıcı</li>
            <li>Biletini Anında Alma Kolaylığı</li>
            <li>Cebten Her An Canlı Destek İmkanı</li>
            <li>Uygulamayı Şimdi Ücretsiz İndir!</li>
          </ul>

          <div className="flex gap-2 mt-4">
            <Image src="/app-store.png" alt="App Store" width={100} height={30} />
            <Image src="/google-play.png" alt="Google Play" width={100} height={30} />
            <Image src="/app-gallery.png" alt="AppGallery" width={100} height={30} />
          </div>
        </div>

        {/* Sağ Kart */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-3">
            Deloitte Technology Fast 50™ Türkiye Listesindeyiz!
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Obilet, Türkiye’nin en hızlı büyüyen ilk 50 teknoloji şirketinin sıralandığı
            Deloitte Technology Fast 50™ Türkiye 2023 listesinde bir kez daha yer aldı.
          </p>

          <div className="flex flex-col items-center">
            <Image src="/deloitte-fast50.png" alt="Deloitte" width={160} height={100} />

            <div className="flex gap-2 mt-4">
              <Image src="/app-store.png" alt="App Store" width={100} height={30} />
              <Image src="/google-play.png" alt="Google Play" width={100} height={30} />
              <Image src="/app-gallery.png" alt="AppGallery" width={100} height={30} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
