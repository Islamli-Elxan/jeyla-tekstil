import Image from "next/image";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

export default function AdminProductsPage() {
  return (
    <div className="p-8 md:p-10">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-display text-3xl text-charcoal-950">Məhsullar</h1>
          <p className="mt-1 text-sm text-taupe-500">
            {products.length} aktiv məhsul
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">
            <Plus className="h-4 w-4" />
            Yeni məhsul
          </Link>
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe-500" />
          <Input placeholder="Məhsul axtar..." className="pl-10" />
        </div>
        <Button variant="outline">Filtr</Button>
      </div>

      <div className="mt-6 border border-cream-200 bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-cream-50 text-left text-xs tracking-wide uppercase text-taupe-500">
            <tr>
              <th className="px-6 py-3 font-medium">Şəkil</th>
              <th className="px-6 py-3 font-medium">Ad</th>
              <th className="px-6 py-3 font-medium">Kateqoriya</th>
              <th className="px-6 py-3 font-medium">Qiymət</th>
              <th className="px-6 py-3 font-medium">Stok</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-200">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-cream-50 transition-colors">
                <td className="px-6 py-3">
                  <div className="relative h-12 w-12 overflow-hidden bg-cream-100">
                    {p.images[0] && (
                      <Image
                        src={p.images[0].url}
                        alt={p.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    )}
                  </div>
                </td>
                <td className="px-6 py-3 font-medium text-espresso-900">
                  {p.name}
                </td>
                <td className="px-6 py-3 text-taupe-500">{p.categorySlug}</td>
                <td className="px-6 py-3 text-espresso-900">
                  {formatPrice(p.price, p.currency)}
                </td>
                <td className="px-6 py-3 text-espresso-900">{p.stock}</td>
                <td className="px-6 py-3">
                  <span className="inline-flex items-center bg-cream-100 px-2.5 py-1 text-[11px] tracking-wide uppercase text-espresso-900">
                    {p.isActive ? "Aktiv" : "Deaktiv"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
