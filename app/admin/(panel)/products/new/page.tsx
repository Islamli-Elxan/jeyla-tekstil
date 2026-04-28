"use client";

import Link from "next/link";
import { ArrowLeft, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/lib/mock-data";

export default function NewProductPage() {
  return (
    <div className="p-8 md:p-10">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-xs tracking-wide uppercase text-taupe-500 hover:text-espresso-900 transition-colors"
      >
        <ArrowLeft className="h-3 w-3" />
        Məhsullara qayıt
      </Link>

      <div className="mt-4 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-display text-3xl text-charcoal-950">
            Yeni məhsul
          </h1>
          <p className="mt-1 text-sm text-taupe-500">
            Kataloqa yeni bir məhsul əlavə edin
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="default">
            Qaralama saxla
          </Button>
          <Button size="default">Yadda saxla</Button>
        </div>
      </div>

      <div className="mt-8 border border-cream-200 bg-white p-6 md:p-8">
        <Tabs defaultValue="main">
          <TabsList>
            <TabsTrigger value="main">Əsas</TabsTrigger>
            <TabsTrigger value="images">Şəkillər</TabsTrigger>
            <TabsTrigger value="variants">Variantlar</TabsTrigger>
            <TabsTrigger value="seo">SEO</TabsTrigger>
          </TabsList>

          <TabsContent value="main">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="name">Məhsul adı (AZ)</Label>
                <Input id="name" placeholder="Aurora — Krem Kətan Pərdə" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="slug">URL (slug)</Label>
                <Input id="slug" placeholder="aurora-krem-keten-perde" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="shortDesc">Qısa təsvir</Label>
                <textarea
                  id="shortDesc"
                  rows={2}
                  placeholder="2-3 cümlə"
                  className="flex w-full border border-cream-200 bg-white px-4 py-3 text-sm text-espresso-900 placeholder:text-taupe-500 focus-visible:outline-none focus-visible:border-bronze-600"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="desc">Tam təsvir</Label>
                <textarea
                  id="desc"
                  rows={6}
                  placeholder="Məhsul haqqında ətraflı məlumat..."
                  className="flex w-full border border-cream-200 bg-white px-4 py-3 text-sm text-espresso-900 placeholder:text-taupe-500 focus-visible:outline-none focus-visible:border-bronze-600"
                />
              </div>
              <div className="space-y-2">
                <Label>Kateqoriya</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.slug} value={c.slug}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sku">SKU</Label>
                <Input id="sku" placeholder="JT-PRD-001" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Qiymət (AZN)</Label>
                <Input id="price" type="number" placeholder="189" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="oldPrice">Köhnə qiymət (opsional)</Label>
                <Input id="oldPrice" type="number" placeholder="229" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">Stok</Label>
                <Input id="stock" type="number" placeholder="24" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="material">Material</Label>
                <Input id="material" placeholder="100% Təbii Kətan" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="images">
            <div className="space-y-4">
              <Label>Məhsul şəkilləri (5-10)</Label>
              <label className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center border-2 border-dashed border-cream-200 bg-cream-50 px-6 py-10 text-center transition-colors hover:border-bronze-600">
                <Upload className="h-8 w-8 text-taupe-500" />
                <p className="mt-4 font-display text-lg text-charcoal-950">
                  Şəkilləri bura sürüşdürün
                </p>
                <p className="mt-1 text-xs text-taupe-500">
                  və ya klikləyərək seçin · PNG, JPG, WebP · max 5MB
                </p>
                <input type="file" multiple accept="image/*" className="hidden" />
              </label>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="group relative aspect-square border border-cream-200 bg-cream-100"
                  >
                    <div className="flex h-full w-full items-center justify-center text-xs text-taupe-500">
                      Şəkil {i}
                    </div>
                    <button className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center bg-white/90 text-espresso-900 opacity-0 transition-opacity group-hover:opacity-100">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
              <p className="text-xs text-taupe-500">
                Şəkilləri sürüşdürərək sıralayın. İlk şəkil məhsulun əsas
                şəkli kimi göstəriləcək.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="variants">
            <div className="space-y-6">
              <div>
                <Label>Rənglər</Label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">+ Rəng əlavə et</Button>
                </div>
              </div>
              <div>
                <Label>Ölçülər</Label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">+ Ölçü əlavə et</Button>
                </div>
              </div>
              <p className="text-xs text-taupe-500">
                Variantlar əlavə edildikdə müştərilər məhsul səhifəsində rəng
                və ölçü seçə biləcəklər.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="seo">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="meta-title">Meta başlıq</Label>
                <Input id="meta-title" placeholder="Aurora Kətan Pərdə · Jeyla Tekstil" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meta-desc">Meta təsvir</Label>
                <textarea
                  id="meta-desc"
                  rows={3}
                  placeholder="Google nəticələrində göstəriləcək qısa təsvir (max 160 simvol)"
                  className="flex w-full border border-cream-200 bg-white px-4 py-3 text-sm text-espresso-900 placeholder:text-taupe-500 focus-visible:outline-none focus-visible:border-bronze-600"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keywords">Açar sözlər (vergül ilə)</Label>
                <Input id="keywords" placeholder="pərdə, kətan, krem, ev tekstili" />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
