import type { Category, Product, ProductColor, ProductSize } from "@/types";

const UNSPLASH = "https://images.unsplash.com/";
const IMG_PARAMS = "?auto=format&fit=crop&w=1200&q=80";

const img = (photoId: string, alt: string, order: number) => ({
  id: `${photoId}-${order}`,
  url: `${UNSPLASH}${photoId}${IMG_PARAMS}`,
  alt,
  order,
});

const local = (name: string, alt: string, order: number) => ({
  id: `local-${name}-${order}`,
  url: `/images/${name}.png`,
  alt,
  order,
});

const COLORS: Record<string, ProductColor> = {
  cream: { id: "cream", name: "Krem", hex: "#F5EFE6" },
  sand: { id: "sand", name: "Qum", hex: "#D4C4A8" },
  taupe: { id: "taupe", name: "Boz-bej", hex: "#9C8B73" },
  bronze: { id: "bronze", name: "Bronz", hex: "#8B6F47" },
  espresso: { id: "espresso", name: "Espresso", hex: "#3D2E1F" },
  ivory: { id: "ivory", name: "Fil sümüyü", hex: "#F8F4E9" },
  charcoal: { id: "charcoal", name: "Antrasit", hex: "#1A1410" },
  rose: { id: "rose", name: "Pudralı", hex: "#D9B6A3" },
};

const SIZES: Record<string, ProductSize> = {
  s140x240: { id: "140x240", label: "140 × 240 sm" },
  s200x260: { id: "200x260", label: "200 × 260 sm" },
  s260x280: { id: "260x280", label: "260 × 280 sm" },
  bedSingle: { id: "single", label: "Tək nəfərlik (160×220)" },
  bedDouble: { id: "double", label: "İkinəfərlik (200×220)" },
  bedKing: { id: "king", label: "King size (240×260)" },
  oneSize: { id: "onesize", label: "Tək ölçü" },
  s40x40: { id: "40x40", label: "40 × 40 sm" },
  s50x50: { id: "50x50", label: "50 × 50 sm" },
};

export const categories: Category[] = [
  {
    slug: "perdeler",
    name: "Pərdələr",
    description:
      "Otağınıza zəriflik və işıq nəzarəti qatan premium pərdə kolleksiyası — kətan, məxmər və şifon.",
    imageUrl: "/images/cat-perde.png",
    order: 1,
  },
  {
    slug: "yataq-destleri",
    name: "Yataq Dəstləri",
    description:
      "100% pambıq və kətan yataq dəstləri — incə toxuma, dərin yuxu üçün düşünülmüş premium tekstil.",
    imageUrl: "/images/cat-nevresim.png",
    order: 2,
  },
  {
    slug: "ev-dekoru",
    name: "Ev Dekoru",
    description:
      "Yastıqlar, pledlər və masa örtükləri — evinizə incə toxunuşlar əlavə edən detallar.",
    imageUrl: "/images/cat-yastiq.png",
    order: 3,
  },
];

export const products: Product[] = [
  // ---- PƏRDƏLƏR ----
  {
    id: "p-001",
    slug: "kremrengli-keten-perde-aurora",
    name: "Aurora — Krem Kətan Pərdə",
    shortDescription:
      "İncə kətan toxuma, gün işığını yumşaldan, otağa istilik qatan premium pərdə.",
    description:
      "Aurora kolleksiyasından krem rəngli kətan pərdə təbii ipliklərdən toxunmuşdur. Yarı şəffaf strukturu sayəsində otağa nəzakətli işıq daxil olur, eyni zamanda məxfilik qorunur. Hər panel əl ilə tikilmiş kənarlara və gizli halqa sisteminə malikdir.",
    categorySlug: "perdeler",
    price: 189,
    oldPrice: 229,
    currency: "AZN",
    stock: 24,
    sku: "JT-PRD-001",
    images: [
      local("prod-aurora-perde", "Aurora krem kətan pərdə", 1),
      local("cat-perde", "Pərdənin pəncərədə görünüşü", 2),
      local("prod-sifon-perde", "Pəncərə qarşısında pərdə", 3),
      local("prod-sandstone-perde", "Pərdə toxuma detalı", 4),
    ],
    colors: [COLORS.cream, COLORS.sand, COLORS.ivory],
    sizes: [SIZES.s140x240, SIZES.s200x260, SIZES.s260x280],
    material: "100% Təbii Kətan",
    dimensions: "140 × 240 sm (standart)",
    care: "30°C-də yumşaq yuyulma. Aşağı temperaturda ütüləmə. Ağartıcı istifadə etməyin.",
    shipping: "24 saat ərzində Bakıda göndərilir. Bölgələrə 2-4 iş günü.",
    isFeatured: true,
    isNew: true,
    isActive: true,
  },
  {
    id: "p-002",
    slug: "mexmer-perde-velvet-noir",
    name: "Velvet Noir — Məxmər Pərdə",
    shortDescription: "Sıx məxmər toxuma, tam qaranlıq effekti, otağa zənginlik qatır.",
    description:
      "Velvet Noir məxmər pərdə yataq otağı və qonaq otaqları üçün düşünülmüşdür. Sıx struktur işığı tamamilə bloklayır və səs izolyasiyası təmin edir. Klassik draping ilə kralə hissi yaradır.",
    categorySlug: "perdeler",
    price: 279,
    currency: "AZN",
    stock: 18,
    sku: "JT-PRD-002",
    images: [
      local("prod-velvet-perde", "Velvet Noir məxmər pərdə", 1),
      local("prod-aurora-perde", "Məxmər toxumanın görünüşü", 2),
      local("cat-perde", "Pərdə tam panel görünüşü", 3),
      local("prod-sandstone-perde", "Otağın ümumi atmosferi", 4),
    ],
    colors: [COLORS.espresso, COLORS.bronze, COLORS.charcoal],
    sizes: [SIZES.s200x260, SIZES.s260x280],
    material: "Premium Pambıq Məxmər",
    dimensions: "200 × 260 sm",
    care: "Yalnız quru təmizləmə. Toza qarşı yumşaq fırça ilə təmizləyin.",
    shipping: "2-3 iş günü ərzində göndərilir.",
    isFeatured: true,
    isActive: true,
  },
  {
    id: "p-003",
    slug: "sifon-perde-zara-light",
    name: "Zara Light — Şifon Pərdə",
    shortDescription: "Yüngül şifon, zərif düşmə, otaqlarınıza efemer toxunuş.",
    description:
      "Zara Light şifon pərdə yüngül və havadar quruluşu ilə otağa səmavi atmosfer qatır. Birinci və ya ikinci qat pərdə kimi istifadə edilə bilər.",
    categorySlug: "perdeler",
    price: 119,
    currency: "AZN",
    stock: 42,
    sku: "JT-PRD-003",
    images: [
      local("prod-sifon-perde", "Şifon pərdə pəncərədə", 1),
      local("prod-aurora-perde", "Yataq otağında şifon", 2),
      local("cat-perde", "İşıq filtrasiyası", 3),
      local("prod-sandstone-perde", "Yumşaq düşmə", 4),
    ],
    colors: [COLORS.ivory, COLORS.cream, COLORS.rose],
    sizes: [SIZES.s140x240, SIZES.s200x260],
    material: "100% Polyester Şifon",
    dimensions: "140 × 240 sm",
    care: "30°C-də incə yuyulma proqramı. İslaq ütüləmə.",
    shipping: "24 saat ərzində göndərilir.",
    isFeatured: true,
    isNew: true,
    isActive: true,
  },
  {
    id: "p-004",
    slug: "linen-perde-sandstone",
    name: "Sandstone — Kətan Karnış Pərdə",
    shortDescription: "Qum tonlu qalın kətan, mətbəx və yemək otağı üçün ideal.",
    description:
      "Sandstone kətan pərdəsi qum tonu ilə təbii materialları sevənlər üçün düşünülmüşdür. Möhkəm tikiş və davamlı struktur uzunmüddətli istifadə təmin edir.",
    categorySlug: "perdeler",
    price: 159,
    currency: "AZN",
    stock: 30,
    sku: "JT-PRD-004",
    images: [
      local("prod-sandstone-perde", "Sandstone kətan pərdə", 1),
      local("prod-aurora-perde", "Pəncərə kətan pərdə", 2),
      local("cat-perde", "Otaq görünüşü", 3),
      local("prod-sifon-perde", "Pərdə toxuması", 4),
    ],
    colors: [COLORS.sand, COLORS.taupe],
    sizes: [SIZES.s140x240, SIZES.s200x260],
    material: "80% Kətan, 20% Pambıq",
    dimensions: "200 × 260 sm",
    care: "40°C-də yuyulma. Aşağı temperaturda ütüləmə.",
    shipping: "1-2 iş günü.",
    isFeatured: true,
    isActive: true,
  },

  // ---- YATAQ DƏSTLƏRİ ----
  {
    id: "p-005",
    slug: "pambiq-yataq-desti-mira-cream",
    name: "Mira — Pambıq Yataq Dəsti",
    shortDescription:
      "300 thread-count pambıq saten, yumşaq toxunuş, dərin yuxu üçün ideal.",
    description:
      "Mira yataq dəsti yüksək sıxlıqlı pambıq satenlə hazırlanıb. Dəstə daxildir: 1 yorğan üzü, 1 mələfə (lastikli), 2 yastıq üzü. Hipoallergen və nəfəs alan struktur.",
    categorySlug: "yataq-destleri",
    price: 249,
    oldPrice: 299,
    currency: "AZN",
    stock: 35,
    sku: "JT-BED-001",
    images: [
      local("prod-mira-nevresim", "Mira krem yataq dəsti", 1),
      local("prod-anatolia-nevresim", "Yataq detalı yastıqlar", 2),
      local("prod-blanche-nevresim", "Yataq otağı krem ton", 3),
      local("cat-nevresim", "Yataq dəstinin toxuması", 4),
    ],
    colors: [COLORS.cream, COLORS.ivory, COLORS.sand],
    sizes: [SIZES.bedSingle, SIZES.bedDouble, SIZES.bedKing],
    material: "100% Pambıq Saten (300 TC)",
    dimensions: "200 × 220 sm (yorğan üzü)",
    care: "60°C-yə qədər yuyulma. Orta temperaturda ütüləmə.",
    shipping: "24 saat ərzində göndərilir.",
    isFeatured: true,
    isNew: true,
    isActive: true,
  },
  {
    id: "p-006",
    slug: "keten-yataq-desti-anatolia",
    name: "Anatolia — Kətan Yataq Dəsti",
    shortDescription:
      "Yuyulmuş kətan, hər yuyuşda daha yumşaq, təbii zəriflik.",
    description:
      "Anatolia kətan yataq dəsti təbii Avropa kətanından hazırlanıb. Stone-washed prosesi sayəsində ilk gündən yumşaqdır və zaman keçdikcə daha xoş bir toxunuş əldə edir.",
    categorySlug: "yataq-destleri",
    price: 389,
    currency: "AZN",
    stock: 12,
    sku: "JT-BED-002",
    images: [
      local("prod-anatolia-nevresim", "Anatolia kətan yataq dəsti", 1),
      local("prod-mira-nevresim", "Yastıq və mələfə", 2),
      local("prod-blanche-nevresim", "Yataq tam görünüş", 3),
      local("cat-nevresim", "Otaq atmosferi", 4),
    ],
    colors: [COLORS.taupe, COLORS.sand, COLORS.cream],
    sizes: [SIZES.bedDouble, SIZES.bedKing],
    material: "100% Stone-washed Kətan",
    dimensions: "240 × 260 sm (king)",
    care: "30°C-də yumşaq yuyulma. Ütüləmək məsləhət görülmür — təbii burulmalar gözəldir.",
    shipping: "2-3 iş günü.",
    isFeatured: true,
    isActive: true,
  },
  {
    id: "p-007",
    slug: "perkal-yataq-desti-blanche",
    name: "Blanche — Perkal Yataq Dəsti",
    shortDescription:
      "Klassik ağ perkal, yüngül və sərin, yay üçün ideal.",
    description:
      "Blanche perkal yataq dəsti yüngül və sərin toxuması ilə isti gecələrdə rahatlıq təqdim edir. Klassik ağ rəng hər yataq otağı dizaynına uyğun gəlir.",
    categorySlug: "yataq-destleri",
    price: 199,
    currency: "AZN",
    stock: 28,
    sku: "JT-BED-003",
    images: [
      local("prod-blanche-nevresim", "Blanche ağ perkal yataq dəsti", 1),
      local("prod-mira-nevresim", "Detallar — perkal", 2),
      local("prod-anatolia-nevresim", "Yataq otağı", 3),
      local("cat-nevresim", "Otaq atmosferi", 4),
    ],
    colors: [COLORS.ivory, COLORS.cream],
    sizes: [SIZES.bedSingle, SIZES.bedDouble],
    material: "100% Pambıq Perkal",
    dimensions: "200 × 220 sm",
    care: "60°C-yə qədər yuyulma.",
    shipping: "24 saat ərzində göndərilir.",
    isFeatured: true,
    isActive: true,
  },
  {
    id: "p-008",
    slug: "saten-yataq-desti-rose-mist",
    name: "Rose Mist — Saten Yataq Dəsti",
    shortDescription:
      "Pudralı çəhrayı saten, parıltılı görünüş, romantik atmosfer.",
    description:
      "Rose Mist saten yataq dəsti pudralı çəhrayı tonu və parıltılı toxuması ilə yataq otağına romantik bir atmosfer qatır.",
    categorySlug: "yataq-destleri",
    price: 269,
    currency: "AZN",
    stock: 16,
    sku: "JT-BED-004",
    images: [
      local("prod-rose-nevresim", "Rose Mist saten yataq dəsti", 1),
      local("prod-mira-nevresim", "Saten detalları", 2),
      local("prod-blanche-nevresim", "Yastıqlar", 3),
      local("cat-nevresim", "Otaq", 4),
    ],
    colors: [COLORS.rose, COLORS.cream],
    sizes: [SIZES.bedDouble, SIZES.bedKing],
    material: "Mikrofiber Saten",
    dimensions: "200 × 220 sm",
    care: "30°C-də incə yuyulma. Orta temperaturda ütüləmə.",
    shipping: "1-2 iş günü.",
    isFeatured: true,
    isNew: true,
    isActive: true,
  },

  // ---- EV DEKORU ----
  {
    id: "p-009",
    slug: "dekorativ-yastiq-terra",
    name: "Terra — Dekorativ Yastıq",
    shortDescription:
      "Toxuma örtüklü dekorativ yastıq, divan və yataq üçün incə vurğu.",
    description:
      "Terra dekorativ yastıq əl toxuması örtüyə malikdir. İçi yumşaq mikrofiber doldurma ilə təmin edilib. Divan, kreslo və ya yatağa zəngin bir vurğu əlavə edir.",
    categorySlug: "ev-dekoru",
    price: 79,
    currency: "AZN",
    stock: 50,
    sku: "JT-DEC-001",
    images: [
      local("prod-terra-yastiq", "Terra dekorativ yastıq", 1),
      local("cat-yastiq", "Yastıq divanda", 2),
      local("prod-cashmere-pled", "Otaqda dekor", 3),
      local("prod-masa-ortuyu", "Atmosfer çəkilişi", 4),
    ],
    colors: [COLORS.sand, COLORS.taupe, COLORS.bronze, COLORS.cream],
    sizes: [SIZES.s40x40, SIZES.s50x50],
    material: "Pambıq + Yun qarışığı örtük, mikrofiber doldurma",
    dimensions: "50 × 50 sm",
    care: "Örtük çıxarıla bilər. 30°C-də yuyulma.",
    shipping: "24 saat ərzində göndərilir.",
    isFeatured: true,
    isActive: true,
  },
  {
    id: "p-010",
    slug: "yumusaq-pled-cashmere-glow",
    name: "Cashmere Glow — Yumşaq Pled",
    shortDescription:
      "Kaşmir qarışıqlı pled, soyuq axşamlar üçün toxunma rahatlıq.",
    description:
      "Cashmere Glow pled kaşmir və yun qarışığından toxunmuşdur. Yüngül və istidir, divan üzərində dekorativ element kimi və ya soyuq axşamlarda örtük olaraq mükəmməldir.",
    categorySlug: "ev-dekoru",
    price: 219,
    oldPrice: 269,
    currency: "AZN",
    stock: 22,
    sku: "JT-DEC-002",
    images: [
      local("prod-cashmere-pled", "Cashmere Glow pled", 1),
      local("cat-battaniye", "Pled toxuma detalı", 2),
      local("prod-terra-yastiq", "Otaq atmosferi", 3),
      local("cat-yastiq", "Otaq dekoru", 4),
    ],
    colors: [COLORS.cream, COLORS.taupe, COLORS.bronze],
    sizes: [SIZES.oneSize],
    material: "30% Kaşmir, 70% Merino Yunu",
    dimensions: "130 × 180 sm",
    care: "Yalnız quru təmizləmə.",
    shipping: "1-2 iş günü.",
    isFeatured: true,
    isNew: true,
    isActive: true,
  },
  {
    id: "p-011",
    slug: "masa-ortuyu-linen-rustica",
    name: "Linen Rustica — Masa Örtüyü",
    shortDescription:
      "Yuyulmuş kətan masa örtüyü, gündəlik və xüsusi süfrələr üçün.",
    description:
      "Linen Rustica yuyulmuş kətan masa örtüyü təbii toxumalı və zərif düşmə xüsusiyyətinə malikdir. Hər süfrəyə zəriflik qatır.",
    categorySlug: "ev-dekoru",
    price: 149,
    currency: "AZN",
    stock: 40,
    sku: "JT-DEC-003",
    images: [
      local("prod-masa-ortuyu", "Linen Rustica masa örtüyü", 1),
      local("cat-yastiq", "Masada düşmə", 2),
      local("prod-terra-yastiq", "Detal toxuma", 3),
      local("prod-cashmere-pled", "Süfrə qurulumu", 4),
    ],
    colors: [COLORS.cream, COLORS.sand, COLORS.taupe],
    sizes: [{ id: "150x250", label: "150 × 250 sm" }, { id: "180x320", label: "180 × 320 sm" }],
    material: "100% Stone-washed Kətan",
    dimensions: "150 × 250 sm",
    care: "40°C-də yuyulma. Yumşaq ütüləmə.",
    shipping: "24 saat ərzində göndərilir.",
    isFeatured: true,
    isActive: true,
  },
  {
    id: "p-012",
    slug: "havlu-desti-spa-bronze",
    name: "Spa Bronze — Hamam Dəsti",
    shortDescription:
      "Qalın pambıq toxuma dəstəsi, otelə xas yumşaqlıq.",
    description:
      "Spa Bronze dəstəsi 600 GSM pambıqdan toxunmuş 4 hamam dəstəsindən ibarətdir: 2 böyük, 2 üz dəstəsi. Yüksək nəm udma və davamlı toxuma.",
    categorySlug: "ev-dekoru",
    price: 129,
    currency: "AZN",
    stock: 38,
    sku: "JT-DEC-004",
    images: [
      local("prod-hamam-desti", "Spa Bronze hamam dəsti", 1),
      local("cat-havlu", "Dəstə yığını", 2),
      local("prod-terra-yastiq", "Detal toxuma", 3),
      local("prod-masa-ortuyu", "Hamam atmosferi", 4),
    ],
    colors: [COLORS.bronze, COLORS.taupe, COLORS.cream, COLORS.ivory],
    sizes: [SIZES.oneSize],
    material: "100% Uzun lifli pambıq (600 GSM)",
    dimensions: "70 × 140 sm (böyük), 50 × 90 sm (üz)",
    care: "60°C-yə qədər yuyulma. Yumşaldıcı istifadə etməyin.",
    shipping: "1-2 iş günü.",
    isFeatured: true,
    isActive: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug && p.isActive);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getFeaturedProducts(limit: number = 4): Product[] {
  return products.filter((p) => p.isFeatured && p.isActive).slice(0, limit);
}

export function getRelatedProducts(currentSlug: string, categorySlug: string, limit: number = 4): Product[] {
  return products
    .filter((p) => p.categorySlug === categorySlug && p.slug !== currentSlug && p.isActive)
    .slice(0, limit);
}

export const allColors = Object.values(COLORS);
export const allMaterials = Array.from(new Set(products.map((p) => p.material))).sort();
