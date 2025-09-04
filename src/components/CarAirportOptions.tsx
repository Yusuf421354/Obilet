// src/components/CarAirportOptions.tsx
import Image from "next/image";

const airports = [
  {
    name: "İstanbul Havalimanı",
    image: "/airport/istanbul.jpg",
  },
  {
    name: "Ankara Esenboğa Havalimanı",
    image: "/airport/ankara.jpg",
  },
  {
    name: "Antalya Havalimanı",
    image: "/airport/antalya.jpg",
  },
  {
    name: "Zonguldak Çaycuma Havalimanı",
    image: "/airport/zonguldak.jpg"
  },

];

const otherAirports = [
  "İzmir Adnan Menderes",
  "Trabzon",
  "Dalaman (Muğla)",
  "Erzincan",
  "Gaziantep Oğuzeli",
  "Adana Şakirpaşa",
  "Diyarbakır",
  "Kayseri",
  "Rize-Artvin",
  "Samsun Çarşamba",
  "Hatay",
  "Malatya",
  "Van Ferit Melen",
  "Mardin Prof. Dr. Aziz Sancar",
];

export default function CarAirportOptions() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-4">Yurtiçi Havalimanlarında Kolay Araç Kiralama
        </h2>
        <p className="text-gray-600 text-sm mb-8">
          Uçakla yaptığınız yolculuğun ardından, havalimanından pratik şekilde araç kiralayabilirsiniz.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {airports.map((airport, index) => (
            <div
              key={index}
              className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <Image
                src={airport.image}
                alt={airport.name}
                width={300}
                height={200}
                className="w-full h-32 object-cover"
              />
              <p className="text-sm font-medium p-2">{airport.name}</p>
            </div>
          ))} 
        </div>

        <div className="flex flex-wrap gap-2 text-sm">
          {otherAirports.map((name, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md border text-gray-700"
            >
              {name} Havalimanı
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
