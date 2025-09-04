import FerrySearchBox from "./FerrySearchBar";

export default function FerryHeader() {
  return (
    <header className="relative bg-[#e60000] text-white pb-20">
      {/* Üst Menü */}
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold">obilet</div>

        {/* Menü */}
        <nav className="flex items-center gap-6 text-sm">
          <a href="#" className="font-semibold border-b border-white pb-1">Otobüs</a>
          <a href="#">Uçak</a>
          <a href="#">Otel</a>
          <a href="#">Araç</a>
          <a href="#">Feribot</a>
        </nav>
      </div>

      {/* Arama Kutusu YÜZEREK çıkmalı */}
      <div className="absolute left-1/2 transform -translate-x-1/2 translate-y-full w-full max-w-6xl px-4">
        <FerrySearchBox />
      </div>
    </header>
  );
}
