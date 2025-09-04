"use client";

import { useState } from "react";

const cities = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"];

export default function CityFilter() {
  const [selectedCity, setSelectedCity] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCity(event.target.value);
    // Burada şehir verisine göre filtreleme işlemi yapılabilir
    console.log("Seçilen şehir:", event.target.value);
  };

  return (
    <div className="my-6">
      <label className="block mb-2 text-lg font-medium text-gray-700">
        Şehir Seçin:
      </label>
      <select
        value={selectedCity}
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">-- Şehir seçin --</option>
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}
