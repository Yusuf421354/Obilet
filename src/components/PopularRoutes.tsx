"use client";

export default function PopularRoutes() {
  const routes = [
    {
      from: "İstanbul",
      to: "Ankara",
      company: "Metro Turizm",
      price: "400 TL",
    },
    {
      from: "İzmir",
      to: "Antalya",
      company: "Pamukkale Turizm",
      price: "350 TL",
    },
    {
      from: "Bursa",
      to: "Eskişehir",
      company: "Kamil Koç",
      price: "280 TL",
    },
    {
      from: "Adana",
      to: "Gaziantep",
      company: "Star Diyarbakır",
      price: "310 TL",
    },
  ];

  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-6 text-center">Popüler Otobüs Seferleri</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {routes.map((route, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="text-sm text-gray-500 mb-1">{route.company}</div>
              <div className="font-bold text-md mb-1">
                {route.from} → {route.to}
              </div>
              <div className="text-blue-600 font-semibold">{route.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
