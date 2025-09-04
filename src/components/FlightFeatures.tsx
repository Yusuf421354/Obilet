import React from "react";
import { FaPlaneDeparture, FaChair, FaClock, FaCreditCard } from "react-icons/fa";

export default function FlightFeatures() {
  return (
    <section className="bg-gray-50 py-12 px-4 md:px-0">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">
          Seyahatinizi Kolaylaştıracak Özellikler
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <FeatureCard
            icon={<FaPlaneDeparture size={32} />}
            title="Uçuş Seçenekleri"
            description="Onlarca hava yolu arasından en uygun uçuşu seçin."
          />
          <FeatureCard
            icon={<FaChair size={32} />}
            title="Kolay Koltuk Seçimi"
            description="Uçuş öncesi koltuk seçimi yapabilirsiniz."
          />
          <FeatureCard
            icon={<FaClock size={32} />}
            title="Esnek Bilet İptali"
            description="Çoğu bilette iptal veya değişiklik yapabilirsiniz."
          />
          <FeatureCard
            icon={<FaCreditCard size={32} />}
            title="Taksitli Ödeme"
            description="Kredi kartınızla güvenle ve taksitle ödeme yapın."
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-md text-center transition">
      <div className="text-red-600 mb-3 flex justify-center">{icon}</div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
