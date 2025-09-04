// src/components/FlightAirlines.tsx
import Image from "next/image";

const airlines = [
  { name: "Turkish Airlines", src: "/airlines/turkish.png" },
  { name: "Pegasus", src: "/airlines/pegasus.png" },
  { name: "SunExpress", src: "/airlines/sunexpress.png" },
  { name: "AJet", src: "/airlines/ajet.png" },
  { name: "AirSerbia", src: "/airlines/airserbia.png" },
  { name: "Uzbekistan", src: "/airlines/uzbekistan.png" },
];

export default function FlightAirlines() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-xl font-bold mb-6">En Çok Tercih Edilen Havayolları</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-items-center items-center">
          {airlines.map((airline) => (
            <Image
              key={airline.name}
              src={airline.src}
              alt={airline.name}
              width={100}
              height={40}
              className="object-contain grayscale hover:grayscale-0 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
