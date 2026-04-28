import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/shop/Header";
import { Footer } from "@/components/shop/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { CollectionView } from "@/components/shop/CollectionView";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/lib/mock-data";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const category = getCategoryBySlug(params.slug);
  if (!category) return { title: "Kolleksiya tapılmadı" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default function CollectionPage({ params }: Props) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();

  const products = getProductsByCategory(params.slug);

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-cream-200 bg-cream-100/40">
          <div className="container-shop py-16 md:py-20">
            <nav className="mb-6 flex items-center gap-2 text-xs text-taupe-500">
              <Link href="/" className="hover:text-espresso-900 transition-colors">
                Ana səhifə
              </Link>
              <span>/</span>
              <span className="text-espresso-900">{category.name}</span>
            </nav>
            <div className="max-w-3xl">
              <p className="heading-eyebrow mb-4">Kolleksiya</p>
              <h1 className="font-display text-display-1 text-charcoal-950">
                {category.name}
              </h1>
              <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-espresso-900/80">
                {category.description}
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-shop">
            <CollectionView products={products} />
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
