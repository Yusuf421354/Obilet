"use client";

import { useState } from "react";

export default function CarSearchBar() {
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnTime, setReturnTime] = useState("");

  return (
    <section className="bg-[#e30613] pb-6 pt-2">
      <div className="max-w-6xl mx-auto px-4">
        {/* Başlık */}
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-4">
          Türkiye’nin Popüler Seyahat Uygulaması <span className="ml-1">👍</span>
        </h2>

        {/* Arama kutusu */}
        <div className="bg-white p-4 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-4">
          <input
            type="text"
            placeholder="Alış Yeri"
            className="flex-1 min-w-[130px] px-4 py-2 border rounded-lg text-sm bg-[#f2f2f2] placeholder:text-gray-500"
          />
          <input
            type="text"
            placeholder="Bırakış Yeri"
            className="flex-1 min-w-[130px] px-4 py-2 border rounded-lg text-sm bg-[#f2f2f2] placeholder:text-gray-500"
          />
                  
          {/* Alış Tarihi */}
          <input      
            type="date  "
            value={pickupDate}
            onChange={(e  ) => setPickupDate(e.target.value)}
            className="fle    x-1 min-w-[130px] px-4 py-2 border rounded-lg text-sm text-gray-700"
          />  
  
          {/* Bırakış Tarihi */}
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="flex-1 min-w-[130px] px-4 py-2 border rounded-lg text-sm text-gray-700"
          />

          {/* Alış Saati */}
          <input
            type="time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            className="flex-1 min-w-[100px] px-4 py-2 border rounded-lg text-sm text-gray-700"
          />

          {/* Bırakış Saati */}
          <input
            type="time"
            value={returnTime}
            onChange={(e) => setReturnTime(e.target.value)}
            className="flex-1 min-w-[100px] px-4 py-2 border rounded-lg text-sm text-gray-700"
          />

          <button className="w-full md:w-auto bg-[#009c79] hover:bg-[#007f64] text-white px-6 py-3 rounded-full font-semibold text-sm">
            Araç Ara
          </button>
        </div>
      </div>
    </section>
  );
}
