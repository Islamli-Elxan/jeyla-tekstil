import Link from "next/link";
import { Header } from "@/components/shop/Header";
import { Footer } from "@/components/shop/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";

export const metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "Kişisel verilerin korunması ve işlenmesine ilişkin bilgilendirme.",
};

export default function KvkkPage() {
  return (
    <>
      <Header />
      <main className="container-shop py-10 md:py-14">
        <h1 className="font-serif text-2xl font-semibold text-[#1a1512] md:text-3xl">KVKK — Aydınlatma metni</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4a4540]">
          Bu sayfa yasal metnin yer tutucusudur. 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma
          metninizi buraya ekleyebilirsiniz.
        </p>
        <Link href="/" className="mt-8 inline-block text-sm font-semibold text-[#BF0D3E] hover:underline">
          Ana sayfaya dön
        </Link>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
