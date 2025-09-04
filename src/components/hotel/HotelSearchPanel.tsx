"use client";

export default function HotelSearchPanel() {
  return (
    <section className="bg-[#e50000] py-10">
      <div className="text-center text-white text-xl font-semibold mb-6">
        Türkiye'nin Güvenilir Seyahat Uygulaması
      </div>

      <div className="bg-white p-4 rounded-xl shadow-md max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-4">
        {/* Nereye */}
        <div className="flex flex-col text-sm">
          <label htmlFor="location" className="text-gray-500 mb-1 mx-auto">
            Nereye
          </label>
          <input
            id="location"
            type="text"
            placeholder="İl, ilçe, tema ya da otel adı yazın"
            className="border border-gray-300 rounded-md px-4 py-2 min-w-[180px]"
          />
        </div>

        {/* Giriş Tarihi */}
        <div className="flex flex-col text-sm">
          <label htmlFor="checkin" className="text-gray-500 mb-1 mx-auto">
            Giriş Tarihi
          </label>
          <input
            id="checkin"
            type="date"
            className="border border-gray-300 rounded-md px-4 py-2 min-w-[140px]"
          />
        </div>

        {/* Çıkış Tarihi */}
        <div className="flex flex-col text-sm">
          <label htmlFor="checkout" className="text-gray-500 mb-1 mx-auto">
            Çıkış Tarihi
          </label>
          <input
            id="checkout"
            type="date"
            className="border border-gray-300 rounded-md px-4 py-2 min-w-[140px]"
          />
        </div>

        {/* Misafir */}
        <div className="flex flex-col text-sm">
          <label htmlFor="guests" className="text-gray-500 mb-1 mx-auto">
            Misafir
          </label>
          <select
            id="guests"
            className="border border-gray-300 rounded-md px-4 py-2 min-w-[160px]"
          >
            <option>2 Misafir 1 Oda</option>
            <option>1 Misafir 1 Oda</option>
            <option>3 Misafir 2 Oda</option>
          </select>
        </div>

        {/* Buton */}
        <button className="bg-green-500 text-white font-semibold rounded-full px-6 py-3 hover:bg-green-600 transition">
          Otel Ara
        </button>
      </div>
    </section>
  );
}
