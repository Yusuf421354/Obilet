import React from "react";

const carModels = [
  {
    title: "Ekonomik Araçlar",
    description: "Uygun fiyatlı ve az yakıt tüketimli araç seçenekleri.",
    icon: "🚗",
  },
  {
    title: "SUV Araçlar",
    description: "Geniş iç hacmiyle konforlu ve güçlü sürüş deneyimi.",
    icon: "🚙",
  },
  {
    title: "Lüks Araçlar",
    description: "Şıklık ve konforun buluştuğu premium modeller.",
    icon: "🚘",
  },
  {
    title: "Minivan ve Aile Araçları",
    description: "Kalabalık aileler için geniş ve güvenli seçenekler.",
    icon: "🚐",
  },
];

const CarModels = () => {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-8">
          Kiralık Araç Modelleri
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {carModels.map((model, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition"
            >
              <div className="text-4xl mb-3">{model.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{model.title}</h3>
              <p className="text-gray-600 text-sm">{model.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarModels;
