import { Hero } from "../components/Hero";
import { CategorySection } from "../components/CategorySection";
import { FeaturedCollection } from "../components/FeaturedCollection";
import { LookbookSection } from "../components/LookbookSection";
import { ReviewsSection } from "../components/ReviewsSection";
import { TrustSection } from "../components/TrustSection";
import { Footer } from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <CategorySection />
      <FeaturedCollection />
      <LookbookSection />
      <ReviewsSection />
      <Footer />
    </>
  );
}
