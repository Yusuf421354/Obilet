const routes = [
  {
    route: "Mudanya → Yenikapı",
    label: "Feribot Bileti",
    price: "945,00 TL",
  },
  {
    route: "Yenikapı → Bandırma",
    label: "Feribot Bileti",
    price: "1.083,00 TL",
  },
  {
    route: "Bandırma → Yenikapı",
    label: "Feribot Bileti",
    price: "1.083,00 TL",
  },
  {
    route: "Kadıköy → Yalova",
    label: "Feribot Bileti",
    price: "945,00 TL",
  },
  {
    route: "Yalova → Pendik",
    label: "Feribot Bileti",
    price: "765,00 TL",
  },
  {
    route: "Yenikapı → Bursa",
    label: "Feribot Bileti",
    price: "765,00 TL",
  },
  {
    route: "Yenikapı → Yalova",
    label: "Feribot Bileti",
    price: "765,00 TL",
  },
  {
    route: "Yalova → Yenikapı",
    label: "Feribot Bileti",
    price: "945,00 TL",
  },
];

export default function FerryPopularRoutes() {
  return (
    <section className="py-10 px-4 max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold mb-6">Popüler Feribot Rotaları</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {routes.map((route, index) => (
          <button
            key={index}
            className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-3 px-4 rounded-lg shadow transition-all"
          >
            <div className="mb-1">{route.route}</div>
            <div className="text-xs">{route.label}</div>
            <div className="text-sm font-bold">{route.price}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
