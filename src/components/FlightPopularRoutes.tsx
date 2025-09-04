// components/FlightPopularRoutes.tsx

export default function FlightPopularRoutes() {
  const routes = [
    { from: "İstanbul", to: "Ankara", price: "849 TL" },
    { from: "İzmir", to: "İstanbul", price: "749 TL" },
    { from: "Antalya", to: "Adana", price: "689 TL" },
    { from: "Diyarbakır", to: "İzmir", price: "799 TL" },
    { from: "Trabzon", to: "İstanbul", price: "879 TL" },
    { from: "Gaziantep", to: "Ankara", price: "739 TL" },
  ];

  return (
    <section className="py-12 px-4 md:px-8 bg-gray-50">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Popüler Uçuş Rotaları
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {routes.map((route, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow hover:shadow-md transition"
          >
            <h3 className="text-base font-medium mb-1">
              {route.from} → {route.to}
            </h3>
            <p className="text-sm text-gray-500">Tek Yön</p>
            <p className="text-lg font-semibold text-primary mt-2">
              {route.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
