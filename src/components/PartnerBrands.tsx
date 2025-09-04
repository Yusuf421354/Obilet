"use client";

export default function PartnerBrands() {
  const logos = [
    { src: "/rize-ses-logo.png", alt: "Rize Ses" },
    { src: "/mersin-nur-logo.png", alt: "Mersin Nur" },
    { src: "/flixbus-logo.png", alt: "Flixbus" },
    { src: "/tulza-tur-logo.png", alt: "Tulza Tur" },
    { src: "/istanbul-seyahat-logo.png", alt: "İstanbul Seyahat" },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="flex flex-wrap justify-center items-center gap-6 mb-4">
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.alt}
              className="h-10 object-contain"
            />
          ))}
        </div>
        <p className="text-sm text-gray-600">Türkiye’nin Seçkin Otobüs Firmaları!</p>
      </div>
    </section>
  );
}
