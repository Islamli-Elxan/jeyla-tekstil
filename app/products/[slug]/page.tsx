import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/shop/Header";
import { Footer } from "@/components/shop/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { Breadcrumb } from "@/components/shop/Breadcrumb";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ProductInfo } from "@/components/shop/ProductInfo";
import { RelatedProducts } from "@/components/shop/RelatedProducts";
import {
  products,
  getProductBySlug,
  getCategoryBySlug,
  getRelatedProducts,
} from "@/lib/mock-data";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Məhsul tapılmadı" };
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images[0] ? [product.images[0].url] : [],
    },
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product.slug, product.categorySlug, 4);

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-cream-200 bg-cream-50">
          <div className="container-shop py-6">
            <Breadcrumb
              items={[
                { label: "Ana səhifə", href: "/" },
                {
                  label: category?.name ?? "Kolleksiya",
                  href: `/collections/${product.categorySlug}`,
                },
                { label: product.name },
              ]}
            />
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-shop">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
              <ProductGallery images={product.images} />
              <ProductInfo product={product} />
            </div>
          </div>
        </section>

        <RelatedProducts products={related} />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
