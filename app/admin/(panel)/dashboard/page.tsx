import Link from "next/link";
import {
  Package,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const stats = [
    {
      label: "Ümumi məhsul",
      value: products.length,
      icon: Package,
      hint: "Aktiv kataloqda",
    },
    {
      label: "Aktiv sifariş",
      value: 7,
      icon: ShoppingCart,
      hint: "Bu həftə",
    },
    {
      label: "Bu ayın satışı",
      value: "4 320 AZN",
      icon: TrendingUp,
      hint: "+12% keçən aya görə",
    },
    {
      label: "Stok azalanlar",
      value: 3,
      icon: AlertTriangle,
      hint: "Diqqət tələb edir",
    },
  ];

  const recentOrders = [
    { no: "JT-2026-0042", customer: "Aysel Məmmədova", total: "289 AZN", status: "Hazırlanır", date: "Bu gün" },
    { no: "JT-2026-0041", customer: "Rəşad Quliyev", total: "189 AZN", status: "Təsdiqləndi", date: "Bu gün" },
    { no: "JT-2026-0040", customer: "Günel Əliyeva", total: "519 AZN", status: "Göndərildi", date: "Dünən" },
    { no: "JT-2026-0039", customer: "Elvin Hüseynov", total: "149 AZN", status: "Çatdırıldı", date: "Dünən" },
    { no: "JT-2026-0038", customer: "Səbinə Babayeva", total: "399 AZN", status: "Yeni", date: "2 gün əvvəl" },
  ];

  return (
    <div className="p-8 md:p-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-charcoal-950">Dashboard</h1>
          <p className="mt-1 text-sm text-taupe-500">
            Mağazanızın ümumi vəziyyətinə baxış
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">+ Yeni məhsul</Link>
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="border border-cream-200 bg-white p-6"
            >
              <div className="flex items-start justify-between">
                <p className="text-xs tracking-wide uppercase text-taupe-500">
                  {stat.label}
                </p>
                <Icon className="h-4 w-4 text-bronze-600" />
              </div>
              <p className="mt-4 font-display text-3xl text-charcoal-950">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-taupe-500">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 border border-cream-200 bg-white">
        <div className="flex items-center justify-between border-b border-cream-200 p-6">
          <h2 className="font-display text-xl text-charcoal-950">
            Son sifarişlər
          </h2>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1 text-xs tracking-wide uppercase text-bronze-600 hover:text-espresso-900 transition-colors"
          >
            Hamısı <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-cream-50 text-left text-xs tracking-wide uppercase text-taupe-500">
              <tr>
                <th className="px-6 py-3 font-medium">Sifariş №</th>
                <th className="px-6 py-3 font-medium">Müştəri</th>
                <th className="px-6 py-3 font-medium">Məbləğ</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Tarix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {recentOrders.map((order) => (
                <tr key={order.no} className="hover:bg-cream-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-espresso-900">
                    {order.no}
                  </td>
                  <td className="px-6 py-4 text-espresso-900">{order.customer}</td>
                  <td className="px-6 py-4 text-espresso-900">{order.total}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center bg-cream-100 px-2.5 py-1 text-[11px] tracking-wide uppercase text-espresso-900">
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-taupe-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
