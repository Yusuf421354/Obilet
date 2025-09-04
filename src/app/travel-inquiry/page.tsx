// src/app/travel-inquiry/page.tsx

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TravelInquiryPage() {
  return (
    <>
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold mb-6">Seyahat Sorgula</h1>

        <form className="bg-white rounded-lg shadow-md p-6 space-y-4">
          {/* Firma Adı */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Firma Adı
            </label>
            <input
              type="text"
              placeholder="Örn: Kamil Koç"
              className="w-full border border-gray-300 rounded-md px-4 py-2"
            />
          </div>

          {/* PNR Numarası */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              PNR Numarası
            </label>
            <input
              type="text"
              placeholder="PNR giriniz"
              className="w-full border border-gray-300 rounded-md px-4 py-2"
            />
          </div>

          {/* Telefon veya Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cep Telefonu veya E-mail
            </label>
            <input
              type="text"
              placeholder="05xx... veya mail@example.com"
              className="w-full border border-gray-300 rounded-md px-4 py-2"
            />
          </div>

          {/* Sorgula Butonu */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md"
          >
            Sorgula
          </button>
        </form>
      </main>

      <Footer />
    </>
  );
}
