import React from "react";
import { FaCheckCircle, FaSearch, FaTicketAlt, FaUserShield, FaClock, FaHeadset } from "react-icons/fa";

export default function FlightBenefits() {
  return (
    <section className="bg-white py-12 px-4 md:px-0">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">
          Ucuz Uçak Bileti Almanın Kolay Yolu
        </h2>

        {/* Üst Bilgilendirici Kartlar */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <BenefitCard icon={<FaCheckCircle size={24} />} title="Check-in Yapın" description="Online check-in’le zamandan tasarruf edebilirsiniz." />
          <BenefitCard icon={<FaSearch size={24} />} title="Uçuş Sorgulayın" description="PNR no ile uçuş detaylarını görüntüleyebilirsiniz." />
          <BenefitCard icon={<FaTicketAlt size={24} />} title="Bilet İşlemlerine Ulaşın" description="İptal/değişim işlemlerini kolayca yapabilirsiniz." />
        </div>

        {/* Alt Avantaj Kartları */}
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <AdvantageCard icon={<FaClock size={32} />} title="25 Milyondan Fazla Ziyaretçi" description="Kullanıcılar için en uygun uçak biletini bulma deneyimi." />
          <AdvantageCard icon={<FaCheckCircle size={32} />} title="2 Dakikada Biletini Al" description="En hızlı rezervasyonla 2 dakikada bileti kap." />
          <AdvantageCard icon={<FaUserShield size={32} />} title="Güvenli Ödeme" description="3D Secure ile güvenli ödeme." />
          <AdvantageCard icon={<FaHeadset size={32} />} title="7/24 Canlı Destek" description="Deneyimli destek ekibimize istediğiniz an ulaşabilirsiniz." />
        </div>
      </div>
    </section>
  );
}

function BenefitCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start space-x-4 bg-gray-50 p-5 rounded-lg shadow-sm">
      <div className="text-red-600">{icon}</div>
      <div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}

function AdvantageCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition">
      <div className="text-red-600 mb-3 flex justify-center">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
