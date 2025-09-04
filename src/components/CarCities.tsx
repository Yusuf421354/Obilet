// src/components/CarCities.tsx

const cities = [
  "Ankara", "İzmir", "Antalya", "Adana", "Bursa", "Gaziantep",
  "İstanbul", "Konya", "Kayseri", "Erzurum", "Trabzon", "Diyarbakır",
];

export default function CarCities() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-4">Tüm Şehirlerde Kolaylıkla Araç Kirala</h2>
        <p className="text-gray-600 text-sm mb-6">
          Yüzlerce araç kiralama firması bünyesinde barındıran obilet, sana Türkiye’nin 81 ilinde kolay ve güvenli kiralama seçenekleri sunuyor...
        </p>

        <div className="flex flex-wrap gap-2 text-sm">
          {cities.map((city, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md border text-gray-700"
            >
              {city} Araç Kiralama
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
