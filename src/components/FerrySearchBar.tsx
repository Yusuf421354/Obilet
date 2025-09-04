"use client";

import { useState } from "react";
import { FaExchangeAlt, FaCalendarAlt } from "react-icons/fa";

export default function FerrySearchBox() {
  const [fromCity, setFromCity] = useState("İstanbul");
  const [toCity, setToCity] = useState("Bursa");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengerCount, setPassengerCount] = useState(1);
  const [isRoundTrip, setIsRoundTrip] = useState(false);

  return (
    <section className="bg-[#e30613] pb-6 pt-2">
      <div className="max-w-6xl mx-auto px-4">
        {/* Başlık */}
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-4">
          Türkiye’nin Popüler Seyahat Uygulaması <span className="ml-1">👍</span>
        </h2>

        {/* Arama Kutusu */}
        <div className="bg-white p-4 rounded-xl shadow-md w-full">
          {/* Tek Yön / Gidiş Dönüş */}
          <div className="flex gap-6 mb-4 text-sm text-gray-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="trip"
                className="accent-red-600"
                checked={!isRoundTrip}
                onChange={() => setIsRoundTrip(false)}
              />
              Tek Yön
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="trip"
                className="accent-red-600"
                checked={isRoundTrip}
                onChange={() => setIsRoundTrip(true)}
              />
              Gidiş-Dönüş
            </label>
          </div>

          {/* Girişler */}
          <div className="flex flex-wrap items-center gap-2 bg-gray-100 p-3 rounded-2xl">
            {/* Nereden */}
            <div className="flex-1 min-w-[160px] bg-white px-4 py-2 rounded-xl shadow-sm">
              <label className="text-xs text-gray-500">Nereden</label>
              <input
                type="text"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                className="w-full text-sm font-semibold outline-none"
              />
            </div>

            {/* Ok ikonu */}
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white shadow">
              <FaExchangeAlt className="text-gray-500" />
            </div>

            {/* Nereye */}
            <div className="flex-1 min-w-[160px] bg-white px-4 py-2 rounded-xl shadow-sm">
              <label className="text-xs text-gray-500">Nereye</label>
              <input
                type="text"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                className="w-full text-sm font-semibold outline-none"
              />
            </div>

            {/* Gidiş Tarihi */}
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm min-w-[140px]">
              <label className="text-xs text-gray-500">Gidiş Tarihi</label>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full text-sm font-semibold outline-none"
              />
            </div>

            {/* Dönüş Tarihi */}
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm min-w-[140px]">
              <label className="text-xs text-gray-500 flex items-center justify-between">
                Dönüş Tarihi <FaCalendarAlt className="text-gray-500 ml-2" />
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                disabled={!isRoundTrip}
                className={`w-full text-sm font-semibold outline-none ${
                  !isRoundTrip ? "text-gray-300 cursor-not-allowed" : ""
                }`}
              />
            </div>

            {/* Yolcular */}
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm min-w-[120px]">
              <label className="text-xs text-gray-500">Yolcular</label>
              <select
                value={passengerCount}
                onChange={(e) => setPassengerCount(parseInt(e.target.value))}
                className="w-full text-sm font-semibold outline-none bg-white"
              >
                {[...Array(6)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} Yolcu
                  </option>
                ))}
              </select>
            </div>

            {/* Ara Butonu */}
            <button className="bg-green-500 text-white font-semibold rounded-full px-6 py-3 hover:bg-green-600 transition min-w-[120px]">
              Feribot Ara
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
