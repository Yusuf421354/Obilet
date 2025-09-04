// src/app/flight/page.tsx

import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Arama ve kampanyalar
import SearchBox from "@/components/SearchBox";
import FlightCampaigns from "@/components/FlightCampaigns";

// Bilgilendirici kartlar
import FlightInfoSection from "@/components/FlightInfoSection";
import FlightBenefits from "@/components/FlightBenefits";
import FlightFeatures from "@/components/FlightFeatures";

// İçerik ve bilgilendirme
import FlightBlogPosts from "@/components/FlightBlogPosts";
import FlightPopularRoutes from "@/components/FlightPopularRoutes";
import FlightTextInfo from "@/components/FlightTextInfo";
import FlightAirlines from "@/components/FlightAirlines";
import FlightFAQ from "@/components/FlightFAQ";

export default function FlightPage() {
  return (
    <main>
      {/* Üst Alan */}
      <Header />
      <SearchBox type="flight" />
      <FlightCampaigns />

      {/* Bilgilendirici Bölümler */}
      <FlightInfoSection />
      <FlightBenefits />
      <FlightFeatures />

      {/* İçerik ve Bilgi */}
      <FlightBlogPosts />
      <FlightPopularRoutes />
      <FlightTextInfo />
      <FlightAirlines />
      <FlightFAQ />

      {/* Footer */}
      <Footer />
    </main>
  );
}
