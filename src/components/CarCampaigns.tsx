// src/components/CarCampaigns.tsx
export default function CarCampaigns() {
  const campaigns = [
    {
      title: "3.000 TL",
      subtitle: "İndirim",
      description: "31 Aralık 2025’e kadar geçerli",
    },
    {
      title: "%25",
      subtitle: "İndirim",
      description: "Seçili firmalarda geçerli",
    },
    {
      title: "%20",
      subtitle: "İndirim",
      description: "Araç kiralamada geçerli",
    },
    {
      title: "%10",
      subtitle: "İndirim",
      description: "16 Ağustos’a kadar geçerli",
    },
  ];

  return (
    <section className="bg-white py-6">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-4">Obilet’e özel fırsatlar</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {campaigns.map((item, index) => (
            <div
              key={index}
              className="bg-white border rounded-lg p-4 text-center shadow-sm hover:shadow-md transition"
            >
              <p className="text-2xl text-red-600 font-bold">{item.title}</p>
              <p className="font-medium">{item.subtitle}</p>
              <p className="text-sm text-gray-500 mt-1">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
