// src/app/ferry/page.tsx

import Header from "@/components/Header";

// Arama ve kampanyalar
import FerrySearchBar from "@/components/FerrySearchBar";
import FerryCampaigns from "@/components/FerryCampaigns";

// Bilgilendirici bölümler
import FerryBenefits from "@/components/FerryBenefits";
import FerryFeatures from "@/components/FerryFeatures";

// İçerik ve bilgilendirme
import FerryBlogPosts from "@/components/FerryBlogPosts";
import FerryFAQ from "@/components/FerryFAQ";
import FerryPopularRoutes from "@/components/FerryPopularRoutes";

// Footer
import FerryBottomFooter from "@/components/FerryBottomFooter";
import FerryPageFooter from "@/components/FerryPageFooter";

export default function FerryPage() {
  return (
    <main className="bg-white">
      {/* Üst Alan */}
      <Header />
      <FerrySearchBar />
      <FerryCampaigns />

      {/* Bilgilendirici Kartlar */}
      <FerryBenefits />
      <FerryFeatures />

      {/* İçerik ve Popüler Rotalar */}
      <FerryBlogPosts />
      <FerryFAQ />
      <FerryPopularRoutes />

      {/* Footer */}
      <FerryBottomFooter />
   
    </main>
  );
}
