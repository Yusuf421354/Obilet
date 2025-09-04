"use client";

import React, { useState } from "react";

type Props = {
  type?: "bus" | "flight";
};

export default function SearchBox({ type = "bus" }: Props) {
  const [nereden, setNereden] = useState("İstanbul Avrupa");
  const [nereye, setNereye] = useState("Ankara");
  const [gidisTarihi, setGidisTarihi] = useState("");
  const [tarihSecimi, setTarihSecimi] = useState<"bugun" | "yarin">("bugun");
  console.log("SearchBox açıldı, type:", type);
  const handleSearch = () => {
    console.log({
      nereden,
      nereye,
      gidisTarihi,
      tarihSecimi,
      type,
    });
  };

  return (
    <section className="bg-red-600 text-white py-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4">
          Türkiye'nin Güvenilir Seyahat Uygulaması
        </h2>

        <div className="bg-white text-black rounded-xl shadow-lg p-4 flex flex-wrap items-center justify-between gap-4">
          {/* Nereden */}
          <div className="flex flex-col text-sm">
            <label htmlFor="nereden" className="text-gray-500 mb-1">
              Nereden
            </label>
            <select
              id="nereden"
              value={nereden}
              onChange={(e) => setNereden(e.target.value)}
              className="p-2 border rounded"
            >
              <option>İstanbul Avrupa</option>
              <option>İstanbul Anadolu</option>
              <option>İzmir</option>
              <option>Ankara</option>
              <option>Bursa</option>
            </select>
          </div>

          {/* Nereye */}
          <div className="flex flex-col text-sm">
            <label htmlFor="nereye" className="text-gray-500 mb-1">
              Nereye
            </label>
            <select
              id="nereye"
              value={nereye}
              onChange={(e) => setNereye(e.target.value)}
              className="p-2 border rounded"
            >
              <option>Ankara</option>
              <option>İstanbul Avrupa</option>
              <option>İstanbul Anadolu</option>
              <option>İzmir</option>
              <option>Bursa</option>
            </select>
          </div>

          {/* Gidiş Tarihi */}
          <div className="flex flex-col text-sm">
            <label htmlFor="gidis" className="text-gray-500 mb-1">
              Gidiş Tarihi
            </label>
            <input
              type="date"
              id="gidis"
              value={gidisTarihi}
              onChange={(e) => setGidisTarihi(e.target.value)}
              className="p-2 border rounded"
            />
          </div>
          
          {/* Tarih Seçimi */}
          <div className="flex flex-col text-sm">
            <span className="text-gray-500 mb-1">Tarih Seçimi</span>
            <label className="mb-1">
              <input
                type="radio"
                name="tarih"
                value="bugun"
                checked={tarihSecimi === "bugun"}
                onChange={() => setTarihSecimi("bugun")}
              />{" "}
              Bugün
            </label>
            <label>
              <input
                type="radio"
                name="tarih"
                value="yarin"
                checked={tarihSecimi === "yarin"}
                onChange={() => setTarihSecimi("yarin")}
              />{" "}
              Yarın
            </label>
          </div>

          {/* Buton */}
          <button
            onClick={handleSearch}
            className="bg-green-500 text-white font-semibold px-6 py-2 rounded-full"
          >
            {type === "flight" ? "Uçak Bileti Ara" : "Otobüs Ara"}
          </button>
        </div>
      </div>
    </section>
  );
}
