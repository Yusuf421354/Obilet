"use client";
import React from "react";
import Image from "next/image";

const blogPosts = [
  {
    title: "Schengen Vizesinde Yeni Dönem: Çok Girişli Vize İmkanı Başladı",
    image: "/images/hotel-blog1.jpg",
  },
  {
    title: "Tisan Adası Gezilecek Yerler: Cennet Koylar, Antik Kalıntılar ve Daha Fazlası",
    image: "/images/hotel-blog2.jpg",
  },
  {
    title: "Kredi Kartı Puanlarınızı Obilet’te Değerlendirin: Adım Adım Rehber",
    image: "/images/hotel-blog3.jpg",
  },
  {
    title: "Fethiye Kamp Alanları: Doğayla İç İçe En Güzel 10 Yer",
    image: "/images/hotel-blog4.jpg",
  },
  {
    title: "Vizesiz Avrupa Rüyası: Arnavutluk’ta Gezilecek Yerler",
    image: "/images/hotel-blog5.jpg",
  },
];

export default function HotelBlogPosts() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Son Yazılar</h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div className="relative w-full h-40">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-sm text-gray-700 font-medium">{post.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
