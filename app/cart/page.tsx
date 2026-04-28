import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/shop/Header";
import { Footer } from "@/components/shop/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { CartPageContent } from "@/components/shop/CartPageContent";

export const metadata: Metadata = {
  title: "Səbətiniz",
  description: "Səbətinizdəki məhsulları yoxlayın və sifarişi tamamlayın.",
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-cream-200 bg-cream-100/40">
          <div className="container-shop py-12 md:py-16">
            <nav className="mb-4 flex items-center gap-2 text-xs text-taupe-500">
              <Link href="/" className="hover:text-espresso-900 transition-colors">
                Ana səhifə
              </Link>
              <span>/</span>
              <span className="text-espresso-900">Səbət</span>
            </nav>
            <h1 className="font-display text-display-1 text-charcoal-950">
              Səbətiniz
            </h1>
          </div>
        </section>
        <section className="section-padding">
          <div className="container-shop">
            <CartPageContent />
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
