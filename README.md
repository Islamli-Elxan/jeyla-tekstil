# Jeyla Tekstil

Premium ev tekstili e-ticarət saytı — Next.js 14 (App Router), TypeScript, Tailwind CSS və shadcn-style komponentlər üzərində qurulub.

## MVP Vəziyyəti

Bu versiya sənəddə təsvir edilən **Mərhələ 1 (MVP / Demo)** hissəsini əhatə edir:

- Next.js 14 + TypeScript + Tailwind setup (bej/krem palitra)
- 3 font ailəsi: Playfair Display, Inter, Cormorant Garamond
- Ana səhifə: Hero + kateqoriyalar + featured products + brend hekayəsi + newsletter
- Kolleksiya səhifəsi (`/collections/[slug]`) — sol filter sidebar + sort dropdown
- Məhsul detal səhifəsi (`/products/[slug]`) — zoomable lightbox qalereya, variant seçiciləri, səbətə əlavə + WhatsApp sifariş düymələri, tabs, oxşar məhsullar
- Səbət: `CartDrawer` (Header-dən açılır) + tam `/cart` səhifəsi + Zustand store ilə `localStorage` persist
- Admin skeleton: `/admin/login`, `/admin/dashboard`, `/admin/products`, `/admin/products/new`
- Mock data: 3 kateqoriya + 12 məhsul (Unsplash şəkilləri ilə)
- Tam responsive (mobil, tablet, desktop)

Real database, auth və ödəniş inteqrasiyası sonrakı mərhələdə gələcək.

## Başlamaq üçün

```bash
# 1. Dependencies qur
npm install

# 2. Mühit dəyişənlərini kopyala
cp .env.example .env.local
# .env.local-da NEXT_PUBLIC_WHATSAPP_NUMBER-i öz nömrənlə əvəz et

# 3. Dev server başlat
npm run dev
```

Açın: <http://localhost:3000>

## Skriptlər

```bash
npm run dev         # Development server
npm run build       # Production build
npm run start       # Production server
npm run lint        # ESLint
npm run type-check  # TypeScript strict yoxlama
```

## Qovluq strukturu

```
jeyla-tekstil/
├── app/
│   ├── page.tsx                      # Ana səhifə
│   ├── layout.tsx                    # Root layout (fontlar, metadata)
│   ├── globals.css
│   ├── collections/[slug]/page.tsx   # Kolleksiya
│   ├── products/[slug]/page.tsx      # Məhsul detal
│   ├── cart/page.tsx                 # Tam səbət
│   └── admin/
│       ├── login/page.tsx
│       └── (panel)/                  # Sidebar-lı layout qrupu
│           ├── layout.tsx
│           ├── dashboard/page.tsx
│           └── products/
│               ├── page.tsx
│               └── new/page.tsx
├── components/
│   ├── ui/                           # Button, Input, Sheet, Select, Tabs, ...
│   ├── shop/                         # Header, Footer, ProductCard, Gallery, ...
│   └── admin/                        # AdminSidebar
├── lib/
│   ├── fonts.ts
│   ├── mock-data.ts                  # 3 kateqoriya + 12 məhsul
│   └── utils.ts
├── store/
│   └── cartStore.ts                  # Zustand + localStorage persist
├── types/
│   └── index.ts
├── public/logo/                      # logo-dark.svg, logo-light.svg buraya
├── tailwind.config.ts
├── next.config.mjs
└── .env.example
```

## Loqo

`public/logo/` qovluğuna aşağıdakı faylları yerləşdirin:

- `logo-dark.svg` — açıq fonlar üçün tünd versiya
- `logo-light.svg` — tünd fonlar üçün açıq versiya
- `favicon.ico`

Hazırda Header-də placeholder olaraq mətn loqo (`Jeyla`) istifadə edilir. SVG-lər əlavə ediləndən sonra `components/shop/Header.tsx` və `Footer.tsx` faylında `<Image>` komponentinə keçmək kifayətdir.

## Dizayn sistemi

Rənglər, typography və spacing `tailwind.config.ts` və `app/globals.css` fayllarında təyin edilib. Premium hiss üçün:

- Düymələr: `rounded-none`
- Section padding: `py-20 md:py-28`
- Container: `max-w-7xl mx-auto px-6`
- Keçidlər: `transition-all duration-300 ease-out`
- Hover: subtle shadow + kiçik translate

## Növbəti addımlar (Mərhələ 2)

1. Supabase layihəsi yaradın və `DATABASE_URL` alın
2. Prisma schema migration
3. Seed data → real DB
4. API routes + admin auth (cookie session + middleware qorunma)
5. Supabase Storage ilə real şəkil yükləmə
6. Checkout + sifariş axını
7. next-intl ilə çoxdillilik (AZ / RU / EN)
8. Azericard inteqrasiyası
9. Vercel deploy
