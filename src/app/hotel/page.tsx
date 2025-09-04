// src/app/hotel/page.tsx

import React from "react";
import Header from "@/components/Header";

// Arama ve giriş
import HotelSearchPanel from "@/components/hotel/HotelSearchPanel";
import OtelInfoSection from "@/components/hotel/OtelInfoSection";

// Avantajlar ve kampanyalar
import HotelBenefits from "@/components/hotel/HotelBenefits";
import HotelDiscounts from "@/components/hotel/HotelDiscounts";
import HotelBookingSteps from "@/components/hotel/HotelBookingSteps";

// Popüler bölgeler ve otel seçenekleri
import PopularHotelRegions from "@/components/hotel/PopularHotelRegions";
import ConceptHotelOptions from "@/components/hotel/ConceptHotelOptions";
import PopularHotelDestinations from "@/components/hotel/PopularHotelDestinations";
import PopularInternationalDestinations from "@/components/hotel/PopularInternationalDestinations";

// Ek içerikler
import EarlyBookingAndEasyStay from "@/components/hotel/EarlyBookingAndEasyStay";
import HotelBlogPosts from "@/components/hotel/HotelBlogPosts";
import HotelFAQ from "@/components/hotel/HotelFAQ";

// Footer
import HotelBottomFooter from "@/components/hotel/HotelBottomFooter";

export default function HotelPage() {
  return (
    <main>
      {/* Üst Alan */}
      <Header />
      <HotelSearchPanel />
      <OtelInfoSection />

      {/* Avantajlar */}
      <HotelBenefits />
      <HotelDiscounts />
      <HotelBookingSteps />

      {/* Popüler Bölgeler ve Seçenekler */}
      <PopularHotelRegions />
      <ConceptHotelOptions />
      <PopularHotelDestinations />
      <PopularInternationalDestinations />

      {/* Bilgilendirici Ek İçerikler */}
      <EarlyBookingAndEasyStay />
      <HotelBlogPosts />
      <HotelFAQ />

      {/* Alt Bilgi */}
      <HotelBottomFooter />
    </main>
  );
}
