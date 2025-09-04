// src/app/page.tsx

import Footer from "@/components/Footer";
import Header from "@/components/Header";

// Arama ve kampanyalar
import SearchBox from "@/components/SearchBox";
import Campaigns from "@/components/Campaigns";

// Bilgilendirici içerikler
import InfoSection from "@/components/InfoSection";
import BlogPosts from "@/components/BlogPosts";

// Marka ve rota bilgileri
import PartnerBrands from "@/components/PartnerBrands";
import PopularRoutes from "@/components/PopularRoutes";
import PopularCities from "@/components/PopularCities";

// Sıkça sorulan sorular
import FAQSection from "@/components/FAQSection";

export default function HomePage() {
  return (
    <div>
      {/* Üst Alan */}
      <Header />
      <SearchBox type="bus" />
      <Campaigns />

      {/* Bilgilendirici Bölümler */}
      <InfoSection />
      <BlogPosts />

      {/* Popüler Rotalar ve Markalar */}
      <PartnerBrands />
      <PopularRoutes />
      <PopularCities />

      {/* SSS */}
      <FAQSection />

      {/* Alt Bilgi */}
      <Footer />
    </div>
  );
}
