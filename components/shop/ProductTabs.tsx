import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from "@/types";

export function ProductTabs({ product }: { product: Product }) {
  return (
    <Tabs defaultValue="details" className="w-full">
      <TabsList>
        <TabsTrigger value="details">Təfərrüatlar</TabsTrigger>
        <TabsTrigger value="care">Baxım qaydaları</TabsTrigger>
        <TabsTrigger value="shipping">Çatdırılma və iadə</TabsTrigger>
      </TabsList>

      <TabsContent value="details">
        <dl className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
          <div className="flex justify-between border-b border-cream-200 py-3">
            <dt className="text-taupe-500">Material</dt>
            <dd className="text-espresso-900">{product.material}</dd>
          </div>
          <div className="flex justify-between border-b border-cream-200 py-3">
            <dt className="text-taupe-500">Ölçü</dt>
            <dd className="text-espresso-900">{product.dimensions}</dd>
          </div>
          <div className="flex justify-between border-b border-cream-200 py-3">
            <dt className="text-taupe-500">SKU</dt>
            <dd className="text-espresso-900">{product.sku}</dd>
          </div>
          <div className="flex justify-between border-b border-cream-200 py-3">
            <dt className="text-taupe-500">Stok</dt>
            <dd className="text-espresso-900">
              {product.stock > 0 ? `${product.stock} ədəd mövcud` : "Stokda yoxdur"}
            </dd>
          </div>
        </dl>
      </TabsContent>

      <TabsContent value="care">
        <p className="leading-relaxed">{product.care}</p>
        <ul className="mt-4 list-inside list-disc space-y-1 text-taupe-500">
          <li>İlk yuyuşdan əvvəl soyuq suda islanması tövsiyə olunur.</li>
          <li>Kəskin kimyəvi maddələrdən çəkinin.</li>
          <li>Birbaşa günəş şüalarından qorunaraq qurudun.</li>
        </ul>
      </TabsContent>

      <TabsContent value="shipping">
        <p className="leading-relaxed">{product.shipping}</p>
        <ul className="mt-4 space-y-2 text-taupe-500">
          <li>· Bakı daxili 300 AZN-dən yuxarı sifarişlərdə pulsuz çatdırılma.</li>
          <li>· 14 gün ərzində iadə hüququ (istifadə olunmamış halda).</li>
          <li>· Bölgələrə çatdırılma 2-4 iş günü.</li>
        </ul>
      </TabsContent>
    </Tabs>
  );
}
