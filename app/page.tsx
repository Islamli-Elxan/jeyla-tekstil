import { Header } from "@/components/shop/Header";
import { Footer } from "@/components/shop/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { Hero } from "@/components/shop/Hero";
import { CategoryGrid } from "@/components/shop/CategoryGrid";
import { TrustBadges } from "@/components/shop/TrustBadges";
import { FeaturedProducts } from "@/components/shop/FeaturedProducts";
import { BrandStory } from "@/components/shop/BrandStory";
import { Reviews } from "@/components/shop/Reviews";
import { FAQ } from "@/components/shop/FAQ";
import { StoreMap } from "@/components/shop/StoreMap";
import { Newsletter } from "@/components/shop/Newsletter";
import { FadeIn } from "@/components/ui/fade-in";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="w-full bg-white">
        <FadeIn><Hero /></FadeIn>
        <FadeIn><CategoryGrid /></FadeIn>
        <FadeIn><FeaturedProducts /></FadeIn>
        <FadeIn><TrustBadges /></FadeIn>
        <FadeIn><BrandStory /></FadeIn>
        <FadeIn><Reviews /></FadeIn>
        <FadeIn><FAQ /></FadeIn>
        <FadeIn><Newsletter /></FadeIn>
        <FadeIn><StoreMap /></FadeIn>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
