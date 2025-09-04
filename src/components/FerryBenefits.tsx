// components/FerryBenefits.tsx
import { FaUsers, FaClock, FaLock, FaHeadset } from "react-icons/fa";

const benefits = [
  {
    icon: <FaUsers className="text-red-600 text-3xl" />,
    title: "Ayda 25 Milyondan Fazla Ziyaretçi",
    description:
      "Yüzlerce seferi karşılaştırabileceğiniz, kolay kullanımı ve güvenli ödeme altyapısı sayesinde obilet her ay milyonlarca kullanıcısına hizmet veriyor.",
  },
  {
    icon: <FaClock className="text-red-600 text-3xl" />,
    title: "2 Dakikada Biletini Al",
    description:
      "Kolay kullanımı ve güvenli ödeme altyapısı ile onlarca firmayı karşılaştırma imkanı yaratan obilet, her kesenin kendi bütçesine uygun feribot biletini 2 dakikada bulmanı sağlıyor.",
  },
  {
    icon: <FaLock className="text-red-600 text-3xl" />,
    title: "Güvenli Ödeme",
    description:
      "Tüm feribot bilet alımlarınızı ister evinizden, ister ofisinizden ya da cep telefonunuzdan kolay, hızlı ve güvenli bir şekilde gerçekleştirebilirsiniz.",
  },
  {
    icon: <FaHeadset className="text-red-600 text-3xl" />,
    title: "7/24 Canlı Destek",
    description:
      "obilet.com ve obilet Mobil Uygulamaları üzerinden yapacağınız tüm işlemlerde müşteri hizmetleri ekibimiz 7/24 yanınızda. Bir tıkla Canlı Destek başlatabilir ve yardım alabilirsiniz.",
  },
];

export default function FerryBenefits() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-xl md:text-2xl font-semibold text-center mb-8">
        Ucuz Feribot Bileti Fiyatları <span className="text-red-600">obilet’te!</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 text-center"
          >
            <div className="mb-3 flex justify-center">{benefit.icon}</div>
            <h3 className="font-semibold text-base mb-2">{benefit.title}</h3>
            <p className="text-sm text-gray-600">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
