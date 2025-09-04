// src/components/CarBenefits.tsx
import { FaCar, FaTags, FaHeadset } from "react-icons/fa";

const benefits = [
  {
    icon: <FaCar className="text-green-600 text-2xl" />,
    title: "150'den fazla araç kiralama şirketi arasından seçim yapma imkânı",
  },
  {
    icon: <FaTags className="text-green-600 text-2xl" />,
    title: "Araç kiralamada birbirinden avantajlı indirimler",
  },
  {
    icon: <FaHeadset className="text-green-600 text-2xl" />,
    title: "7/24 ulaşabileceğiniz müşteri hizmetleri desteği",
  },
];

export default function CarBenefits() {
  return (
    <section className="bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-6">Araç Kiralamanın Hızlı ve Kolay Yolu</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="bg-white flex items-start gap-4 p-4 border rounded-lg shadow-sm"
            >
              {item.icon}
              <p className="text-sm text-gray-700">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
