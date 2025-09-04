// src/components/CarRentalBrands.tsx

"use client";

import Image from "next/image";

const brands = [
  { name: "Garenta", logo: "/brands/garenta.png" },
  { name: "Avis", logo: "/brands/avis.png" },
  { name: "Budget", logo: "/brands/budget.png" },
  { name: "Rent Go", logo: "/brands/rentgo.png" },
  { name: "Enterprise", logo: "/brands/enterprise.png" },
  { name: "Sixt", logo: "/brands/sixt.png" },
];

export default function CarRentalBrands() {
  return (
    <section className="bg-white py-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-xl font-semibold mb-6">
          Güvenilir Araç Kiralama Şirketleri obilet’te
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {brands.map((brand, index) => (
            <div key={index} className="w-28 h-14 relative">
              <Image
                src={brand.logo}
                alt={brand.name}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
