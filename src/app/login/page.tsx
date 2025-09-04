// src/app/login/page.tsx

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <>
      <Header />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
          {/* Kapatma ikonu */}
          <button className="absolute top-2 right-2 text-red-500 text-xl font-bold">
            ✕
          </button>

          <h2 className="text-2xl font-semibold text-center mb-6">Üye Girişi</h2>

          {/* Sosyal giriş butonları */}
          <div className="space-y-3 mb-4">
            <button className="w-full bg-blue-800 text-white py-2 rounded">
              Facebook ile Giriş Yap
            </button>
            <button className="w-full bg-blue-500 text-white py-2 rounded">
              Google ile Giriş Yap
            </button>
          </div>

          {/* Veya */}
          <div className="flex items-center my-4">
            <hr className="flex-1 border-gray-300" />
            <span className="mx-2 text-sm text-gray-400">Veya</span>
            <hr className="flex-1 border-gray-300" />
          </div>

          {/* Form alanları */}
          <form className="space-y-4">
            <input
              type="email"
              placeholder="E-posta Adresi"
              className="w-full border-b p-2 outline-none"
            />
            <input
              type="password"
              placeholder="Şifre"
              className="w-full border-b p-2 outline-none"
            />

            <div className="flex justify-between items-center text-sm text-gray-600">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Beni Hatırla
              </label>
              <a href="#" className="text-red-600 hover:underline">
                Şifrenizi mi Unuttunuz?
              </a>
            </div>

            {/* Giriş Yap butonu */}
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded"
            >
              Giriş Yap
            </button>

            {/* Üye Ol butonu: artık aynı görünüyor */}
            <button
              type="button"
              className="w-full bg-red-600 text-white py-2 rounded"
            >
              Üye Ol
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
