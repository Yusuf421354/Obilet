// src/app/arac/page.tsx

import Header from "@/components/Header";

// Arama ve kampanya
import CarSearchBar from "@/components/CarSearchBar";
import CarCampaigns from "@/components/CarCampaigns";

// Bilgilendirici bölümler
import CarBenefits from "@/components/CarBenefits";
import CarAirportOptions from "@/components/CarAirportOptions";
import CarCities from "@/components/CarCities";
import CarRentalBrands from "@/components/CarRentalBrands";
import CarRentalTips from "@/components/CarRentalTips";

// Araç seçenekleri
import CarModels from "@/components/CarModels";
import CarRentalDuration from "@/components/CarRentalDuration";

// Alt bilgi bölümleri
import CarFAQ from "@/components/CarFAQ";
import CarBlogPosts from "@/components/CarBlogPosts";
import CarFooter from "@/components/CarFooter";

export default function CarPage() {
  return (
    <main className="bg-white">
      {/* Üst Alan */}
      <Header />
      <CarSearchBar />
      <CarCampaigns />

      {/* Bilgilendirici Kartlar */}
      <CarBenefits />
      <CarAirportOptions />
      <CarCities />
      <CarRentalBrands />
      <CarRentalTips />

      {/* Araç Seçenekleri */}
      <CarModels />
      <CarRentalDuration />

      {/* Alt Bilgi Alanları */}
      <CarFAQ />
      <CarBlogPosts />
      <CarFooter />
    </main>
  );
}
