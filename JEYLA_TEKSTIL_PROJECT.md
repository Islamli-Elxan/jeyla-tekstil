# Jeyla Tekstil — Tam Layihə Sənədi (Claude Code üçün)

> **Məqsəd:** Bu sənəd Claude Code-a verildiyində, layihəni sıfırdan tam işlək e-ticarət saytı olaraq qurmaq üçün kifayət edən bütün təlimatları ehtiva edir. Sənəd ardıcıl mərhələlərə bölünüb — Claude Code istər bir addımda, istərsə də mərhələ-mərhələ işləyə bilər.

---

## 1. Layihənin Ümumi Təsviri

**Brend adı:** Jeyla Tekstil
**Sektor:** Premium ev tekstili (pərdələr, yataq dəstləri, ev dekorasiyası)
**Hədəf bazar:** Azərbaycan (genişləndirilmə potensialı ilə Rusiya və Türkiyə)
**Sayt tipi:** E-ticarət + brend təqdimatı (hybrid — həm kataloq, həm online satış)
**Yerləşim:** Baku, Azərbaycan

**Layihənin iki əsas funksiyası:**
1. **Public sayt:** Brendin təqdimatı, məhsul kataloqu, detal səhifələri, səbət, checkout (online ödəniş + WhatsApp sifariş seçimi)
2. **Admin paneli:** `/admin` route altında, tək giriş kodu ilə qorunan, məhsulları əlavə/redaktə/silmək üçün sadə interfeys

**Dizayn istiqaməti:** Açıq bej/krem tonları — isti, "ev hissi" yaradan premium minimalist estetika. Tac brendinin sadəliyi + Zara Home-un istiliyi.

---

## 2. Texnologiya Steki (Final)

| Qat | Texnologiya | Səbəb |
|-----|-------------|-------|
| **Framework** | Next.js 14 (App Router) | SEO kritikdir (e-ticarət Google-dan trafik tələb edir), SSR, image optimization |
| **Dil** | TypeScript | Tip təhlükəsizliyi, uzunmüddətli saxlanma |
| **Styling** | Tailwind CSS | Sürətli UI, utility-first |
| **Komponent kitabxanası** | shadcn/ui | Admin panel üçün hazır komponentlər (Dialog, Table, Form, Toast) |
| **Database + Storage + Auth** | Supabase (PostgreSQL) | Pulsuz tier, bütün xidmətlər bir yerdə, Cloudinary-yə ehtiyac yoxdur |
| **ORM** | Prisma | Type-safe sorğular, migration idarəetməsi |
| **State Management** | Zustand (səbət üçün) + React Context (dil üçün) | Redux-dan daha yüngül |
| **Form idarəetməsi** | React Hook Form + Zod | Validation + type inference |
| **Çoxdillilik** | next-intl | Next.js 14 App Router ilə tam uyğun |
| **Ödəniş** | Azericard Payment Gateway (əsas) + WhatsApp link (alternativ) | Azərbaycan bazarı üçün standart |
| **Deployment** | Vercel | Next.js üçün ideal, GitHub ilə avto-deploy |
| **Analitika** | Vercel Analytics + Google Analytics 4 | |
| **İkona** | Lucide React | Müasir, yüngül |

**Niyə MongoDB yox, PostgreSQL?**
E-ticarət məhsulları strukturlaşmış məlumatlardır (qiymət, stok, ölçü, rəng). Əlaqəli cədvəllər (məhsul → variantlar → stok → sifarişlər) PostgreSQL-də daha təmiz və performanslı işləyir. Supabase bu üstünlüyü pulsuz təmin edir.

---

## 3. Brendinq və Dizayn Sistemi

### 3.1. Rəng Palitrası

```css
/* Tailwind config custom colors */
--cream-50:  #FAF7F2   /* Arxa fon */
--cream-100: #F5EFE6   /* Kart arxa fonu */
--cream-200: #EAE0D0   /* Border, divider */
--sand-300:  #D4C4A8   /* Hover, aksent */
--taupe-500: #9C8B73   /* İkinci dərəcəli mətn */
--bronze-600: #8B6F47  /* Aksent (düymələr, linklər) */
--espresso-900: #3D2E1F /* Əsas mətn */
--charcoal-950: #1A1410 /* Başlıqlar */
--gold-accent: #B8935A  /* "Premium" elementləri (badge-lər, nadir istifadə) */
--white: #FFFFFF        /* Məhsul kartları */
```

### 3.2. Tipoqrafiya

```
Başlıqlar (H1, H2): "Playfair Display" (Google Fonts) — serif, klassik, lüks hiss
Alt başlıqlar (H3, H4): "Cormorant Garamond" — serif, incə
Əsas mətn: "Inter" — sans-serif, yüksək oxunaqlılıq
Aksent (fiyat, düymə): "Inter" — medium/semibold
```

### 3.3. Logo

**Mövcud:** İstifadəçinin hazır logosu var. Onu `/public/logo/` qovluğuna yerləşdirmək lazımdır:
- `logo-dark.svg` (tünd fonda ağ versiya)
- `logo-light.svg` (açıq fonda tünd versiya)
- `favicon.ico`

### 3.4. Dizayn Prinsipləri

- **Çox boşluq (whitespace):** Hər məhsul "nəfəs alsın" — padding 80-120px
- **Böyük məhsul şəkilləri:** Aspect ratio 3:4 (tekstil üçün ideal), hover-da zoom
- **Minimal animasiya:** Fade-in, smooth scroll — heç bir "karusel parodiyası" yox
- **Typography-first hierarchy:** Şəkillər önəmlidir, amma tipoqrafiya da "danışır"
- **Mobile-first:** Azərbaycanda trafik 70%+ mobildir

---

## 4. Qovluq Strukturu

```
jeyla-tekstil/
├── app/
│   ├── [locale]/                    # Çoxdilli route
│   │   ├── (shop)/
│   │   │   ├── page.tsx             # Ana səhifə
│   │   │   ├── collections/
│   │   │   │   └── [slug]/page.tsx  # Kateqoriya səhifəsi
│   │   │   ├── products/
│   │   │   │   └── [slug]/page.tsx  # Məhsul detal səhifəsi
│   │   │   ├── cart/page.tsx        # Səbət
│   │   │   ├── checkout/page.tsx    # Checkout
│   │   │   ├── about/page.tsx       # Haqqımızda
│   │   │   └── contact/page.tsx     # Əlaqə
│   │   └── layout.tsx
│   ├── admin/
│   │   ├── login/page.tsx           # Admin giriş
│   │   ├── dashboard/page.tsx       # Admin ana
│   │   ├── products/
│   │   │   ├── page.tsx             # Məhsul siyahısı
│   │   │   ├── new/page.tsx         # Yeni məhsul
│   │   │   └── [id]/edit/page.tsx   # Redaktə
│   │   ├── orders/page.tsx          # Sifarişlər
│   │   └── layout.tsx
│   ├── api/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── upload/                  # Supabase storage upload
│   │   └── payment/
│   │       ├── azericard/
│   │       └── webhook/
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/                          # shadcn/ui komponentləri
│   ├── shop/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGallery.tsx       # Zoomable qalereya
│   │   ├── ProductFilters.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   └── WhatsAppOrderButton.tsx
│   └── admin/
│       ├── ProductForm.tsx
│       ├── ImageUploader.tsx        # Drag & drop
│       ├── AdminSidebar.tsx
│       └── OrdersTable.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                # Browser client
│   │   ├── server.ts                # Server client
│   │   └── admin.ts                 # Service role (admin only)
│   ├── prisma.ts
│   ├── utils.ts
│   ├── auth.ts                      # Admin kod yoxlama
│   └── payment/
│       └── azericard.ts
├── store/
│   ├── cartStore.ts                 # Zustand
│   └── uiStore.ts
├── messages/
│   ├── az.json
│   ├── ru.json
│   └── en.json
├── prisma/
│   └── schema.prisma
├── public/
│   ├── logo/
│   └── placeholders/
├── types/
│   └── index.ts
├── middleware.ts                    # Admin qorunma + locale yönləndirmə
├── .env.local
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## 5. Məlumat Modeli (Prisma Schema)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Product {
  id          String   @id @default(cuid())
  slug        String   @unique
  nameAz      String
  nameRu      String?
  nameEn      String?
  descAz      String   @db.Text
  descRu      String?  @db.Text
  descEn      String?  @db.Text

  category    Category @relation(fields: [categoryId], references: [id])
  categoryId  String

  price       Decimal  @db.Decimal(10, 2)
  oldPrice    Decimal? @db.Decimal(10, 2)  // Endirim üçün
  currency    String   @default("AZN")

  stock       Int      @default(0)
  sku         String?  @unique

  images      ProductImage[]
  variants    ProductVariant[]

  material    String?  // "100% Pambıq", "Polyester" və s.
  dimensions  String?  // "140x240 sm"

  isFeatured  Boolean  @default(false)
  isActive    Boolean  @default(true)

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  orderItems  OrderItem[]

  @@index([categoryId])
  @@index([isFeatured, isActive])
}

model ProductImage {
  id        String  @id @default(cuid())
  url       String
  altText   String?
  order     Int     @default(0)
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  productId String

  @@index([productId])
}

model ProductVariant {
  id        String  @id @default(cuid())
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  productId String
  color     String?
  size      String?
  stock     Int     @default(0)
  priceModifier Decimal? @db.Decimal(10, 2)

  @@index([productId])
}

model Category {
  id          String   @id @default(cuid())
  slug        String   @unique
  nameAz      String
  nameRu      String?
  nameEn      String?
  descAz      String?  @db.Text
  imageUrl    String?
  order       Int      @default(0)
  isActive    Boolean  @default(true)

  products    Product[]

  createdAt   DateTime @default(now())
}

model Order {
  id              String   @id @default(cuid())
  orderNumber     String   @unique  // JT-2026-0001 formatında

  // Müştəri məlumatları
  customerName    String
  customerPhone   String
  customerEmail   String?
  customerCity    String
  customerAddress String   @db.Text
  customerNote    String?  @db.Text

  // Sifariş
  items           OrderItem[]
  subtotal        Decimal  @db.Decimal(10, 2)
  shippingCost    Decimal  @db.Decimal(10, 2) @default(0)
  total           Decimal  @db.Decimal(10, 2)
  currency        String   @default("AZN")

  // Ödəniş
  paymentMethod   PaymentMethod  // ONLINE, WHATSAPP, CASH_ON_DELIVERY
  paymentStatus   PaymentStatus  @default(PENDING)
  paymentRef      String?        // Azericard transaction ID

  // Status
  status          OrderStatus    @default(PENDING)

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@index([status])
  @@index([customerPhone])
}

model OrderItem {
  id         String  @id @default(cuid())
  order      Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  orderId    String
  product    Product @relation(fields: [productId], references: [id])
  productId  String
  quantity   Int
  price      Decimal @db.Decimal(10, 2)  // Sifariş vaxtındakı qiymət (snapshot)
  productSnapshot Json  // Məhsul məlumatının kopyası (qiymət dəyişsə belə)

  @@index([orderId])
}

model AdminSession {
  id        String   @id @default(cuid())
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())
}

enum PaymentMethod {
  ONLINE
  WHATSAPP
  CASH_ON_DELIVERY
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  REFUNDED
}

enum OrderStatus {
  PENDING       // Yeni sifariş
  CONFIRMED     // Təsdiqləndi
  PREPARING     // Hazırlanır
  SHIPPED       // Göndərildi
  DELIVERED     // Çatdırıldı
  CANCELLED     // Ləğv edildi
}
```

---

## 6. Əsas Səhifələr — Detallı Tələblər

### 6.1. Ana Səhifə (`/`)

**Struktur (yuxarıdan aşağıya):**

1. **Header (sticky):**
   - Sol: Logo
   - Orta: Navigation (Ana səhifə, Kolleksiyalar, Haqqımızda, Əlaqə)
   - Sağ: Dil seçimi (AZ/RU/EN), Axtarış ikonu, Səbət ikonu (badge ilə)

2. **Hero Section:**
   - Tam ekran (min-h-[85vh]) böyük şəkil
   - Üzərində slogan: "Evinizin İncə Toxunuşu" (AZ) / "Тонкое прикосновение к вашему дому" (RU) / "The Gentle Touch of Your Home" (EN)
   - CTA düymə: "Kolleksiyaları Kəşf Et"
   - Aşağıda incə scroll indicator

3. **Kateqoriyalar Grid (3 kart):**
   - Pərdələr | Yataq Dəstləri | Ev Dekoru
   - Hər birinin böyük şəkli + adı, hover-də yüngül zoom

4. **"Ən Çox Satılanlar" (Featured Products):**
   - 4 məhsul grid-də (desktop), 2 (tablet), 1 (mobil)
   - `isFeatured: true` olan məhsullar

5. **Brend hekayəsi bloku:**
   - Solda şəkil, sağda mətn (və ya əksinə)
   - "Jeyla Tekstil haqqında" qısa mətn + "Daha Ətraflı" linki

6. **Müştəri rəyləri (opsional, 2-ci mərhələ):**
   - 3 rəy kartı

7. **Newsletter:**
   - Email ilə abunə olma (hələlik sadəcə UI, funksionallıq sonra)

8. **Footer:**
   - 4 sütun: Brend, Məhsullar, Müştəri xidməti, Əlaqə
   - Sosial medialar (Instagram, Facebook, WhatsApp)
   - Aşağıda copyright + ödəniş ikonları

### 6.2. Kolleksiya Səhifəsi (`/collections/[slug]`)

- Yuxarıda kateqoriya başlığı və qısa təsvir
- Sol tərəfdə filter sidebar (desktop-da sticky):
  - Qiymət aralığı (slider)
  - Rəng (rəng nöqtələri)
  - Material
  - Ölçü
- Orta-sağ: məhsul grid (3 sütun desktop, 2 tablet, 1 mobil)
- Yuxarıda sort dropdown (Yenilər, Qiymətə görə artan/azalan, Ən çox satılan)
- Aşağıda pagination və ya "Daha çox yüklə"

### 6.3. Məhsul Detal Səhifəsi (`/products/[slug]`) — **MVP ƏSAS FOKUSU**

**Layout (desktop: 2 sütun, mobil: vertikal):**

**Sol sütun (50%):**
- **Gallery komponenti:**
  - Əsas böyük şəkil (aspect 3:4)
  - Altında thumbnail sırası (4-6 şəkil)
  - Əsas şəkilə klikdə lightbox açılır (yarpaq effekti yox, sadə fade)
  - Lightbox içində zoom + swipe
  - Keyboard naviqasiya (← →)
  - Library təklifi: `yet-another-react-lightbox` (yüngül və işlək)

**Sağ sütun (50%):**
- Breadcrumb (Ana səhifə / Pərdələr / Məhsul adı)
- Məhsul adı (H1, Playfair Display, 36px)
- Qiymət (böyük, bronze rəngdə) — oldPrice varsa üstü çəkilmiş göstərilir
- Qısa təsvir (2-3 cümlə)
- **Variant seçiciləri:**
  - Rəng (dairə nöqtələr, seçilən qalın border alır)
  - Ölçü (dropdown və ya düymələr)
- Kəmiyyət seçici (- 1 +)
- **2 CTA düymə (yan-yana):**
  - Əsas: "Səbətə Əlavə Et" (bronze background)
  - İkincil: "WhatsApp ilə Sifariş Ver" (outline, WhatsApp ikonu ilə)
    - Klikdə: `https://wa.me/994XXXXXXXXX?text=Salam, [məhsul adı] ilə maraqlanıram. Link: [məhsul URL-i]`
- Təslimat məlumatı (ikonalarla): "24 saat ərzində göndərilir", "14 gün iadə hüququ"
- **Tabs:**
  - Təfərrüatlar (material, ölçü, istehsalçı)
  - Baxım qaydaları
  - Təslimat və İadə

**Altda:** "Oxşar Məhsullar" (4 ədəd)

### 6.4. Səbət (`/cart`)

- Solda məhsul siyahısı (şəkil, ad, variant, kəmiyyət, qiymət, sil ikonu)
- Sağda (sticky): Order summary (subtotal, çatdırılma, total) + "Checkout" düyməsi
- Boş olsa: "Səbətiniz boşdur" + "Kolleksiyaları kəşf et" CTA
- **Həmçinin Header-da CartDrawer** (sidebar) — səbətə əlavə edəndə açılır

### 6.5. Checkout (`/checkout`) — 3 addımlı

1. **Məlumat:** Ad, soyad, telefon, email (opsional)
2. **Çatdırılma:** Şəhər, ünvan, qeyd
3. **Ödəniş:**
   - Online ödəniş (Azericard) — radio seçim
   - Qapıda nağd — radio seçim
   - WhatsApp ilə təsdiq — radio seçim (bu seçim sifarişi `PENDING` statusunda yaradır + avtomatik WhatsApp linki açır)

Seçimdən sonra "Sifarişi Təsdiqlə" düyməsi.

### 6.6. Admin Paneli (`/admin`)

**Giriş (`/admin/login`):**
- Sadə form: tək input (kod daxil et) + "Daxil ol" düyməsi
- Doğru kod → cookie set + `/admin/dashboard`-a yönləndirmə
- Kod `.env` faylında saxlanılır: `ADMIN_ACCESS_CODE=...`
- Session 7 gün davam edir (AdminSession cədvəli)

**Dashboard (`/admin/dashboard`):**
- 4 stat kartı: Ümumi məhsul, Aktiv sifariş, Bu ayın satışı, Stok azalanlar
- Son 5 sifariş cədvəli

**Məhsullar (`/admin/products`):**
- Cədvəl: Şəkil | Ad | Kateqoriya | Qiymət | Stok | Status | Əməliyyatlar
- Yuxarıda "Yeni Məhsul" düyməsi + axtarış + filter

**Yeni/Redaktə Məhsul (`/admin/products/new` və `/admin/products/[id]/edit`):**
- Tabs: Əsas | Şəkillər | Variantlar | SEO
- **Şəkillər tabında:** Drag & drop zone (5-10 şəkil), sıralama (drag to reorder), silmə
- Upload birbaşa Supabase Storage-ə
- "Yadda saxla" + "Yadda saxla və yenisini əlavə et" düymələri

**Sifarişlər (`/admin/orders`):**
- Cədvəl: Sifariş № | Müştəri | Telefon | Məbləğ | Status | Tarix
- Status dəyişdirmə dropdown
- Detallara klikdə modal açılır

---

## 7. Çoxdillilik (next-intl)

### 7.1. Quraşdırma

```bash
npm install next-intl
```

### 7.2. Locale-lər

- `az` (default)
- `ru`
- `en`

### 7.3. URL strukturu

- `/` → `/az` (default redirect)
- `/ru/products/perde-01`
- `/en/collections/curtains`

### 7.4. Messages faylları

Hər dil üçün `messages/[locale].json`:

```json
{
  "header": {
    "home": "Ana səhifə",
    "collections": "Kolleksiyalar",
    "about": "Haqqımızda",
    "contact": "Əlaqə"
  },
  "hero": {
    "title": "Evinizin İncə Toxunuşu",
    "cta": "Kolleksiyaları Kəşf Et"
  },
  "product": {
    "addToCart": "Səbətə Əlavə Et",
    "orderViaWhatsApp": "WhatsApp ilə Sifariş Ver",
    "outOfStock": "Stokda yoxdur"
  }
}
```

### 7.5. Məhsul məlumatları

Database səviyyəsində hər məhsulun `nameAz`, `nameRu`, `nameEn` və `descAz`, `descRu`, `descEn` sahələri var. Active locale-ə görə göstərilir. Əgər tərcümə yoxdursa, AZ-a fallback edilir.

---

## 8. Ödəniş İnteqrasiyası

### 8.1. Azericard (əsas online ödəniş)

1. Azericard merchant hesabı tələb olunur (istifadəçi sonradan əldə edəcək)
2. `.env`-də saxlanılacaq:
   ```
   AZERICARD_MERCHANT_ID=
   AZERICARD_SECRET_KEY=
   AZERICARD_GATEWAY_URL=
   ```
3. İş axını:
   - User "Sifarişi təsdiqlə" düyməsinə basır
   - Server sifarişi DB-də `PENDING` statusunda yaradır
   - Server Azericard-a signed request göndərir, redirect URL alır
   - User Azericard səhifəsinə yönləndirilir
   - Ödənişdən sonra callback URL-ə gəlir (`/api/payment/webhook`)
   - Webhook signature yoxlanılır və sifariş statusu `PAID`-ə dəyişir
4. **Qeyd:** MVP mərhələsində Azericard inteqrasiyası STUB olaraq qurula bilər — real inteqrasiya üçün merchant hesabı lazımdır. İlk versiyada "Qapıda ödəniş" və "WhatsApp ilə təsdiq" seçimləri default aktiv olsun.

### 8.2. WhatsApp sifarişi

Birbaşa link açır:
```
https://wa.me/994XXXXXXXXX?text={encoded_message}
```

Message şablonu:
```
Salam, Jeyla Tekstil saytından sifariş vermək istəyirəm:

🛒 Sifariş №: JT-2026-0001
📦 Məhsullar:
- [Məhsul 1] x 2 — 120 AZN
- [Məhsul 2] x 1 — 80 AZN

💰 Ümumi: 200 AZN
👤 Ad: [Ad Soyad]
📱 Tel: [Telefon]
📍 Ünvan: [Şəhər, ünvan]

Təsdiqinizi gözləyirəm, təşəkkürlər!
```

WhatsApp nömrəsi `.env`-də: `NEXT_PUBLIC_WHATSAPP_NUMBER=994XXXXXXXXX`

---

## 9. Təhlükəsizlik

1. **Admin qorunma:** `middleware.ts` `/admin/*` route-larını yoxlayır, cookie-də valid session token yoxdursa `/admin/login`-ə yönləndirir
2. **Environment variables:** Bütün secret-lər `.env.local`-da, heç bir secret git-ə commit edilmir
3. **Supabase Row Level Security (RLS):**
   - `products` cədvəli: hamı oxuya bilər, yalnız service role yaza bilər
   - `orders` cədvəli: yalnız service role oxuya və yaza bilər (admin panel serverdən çağırır)
4. **API route-larda rate limiting:** Upstash Redis və ya sadə in-memory limiter (checkout və login üçün)
5. **CSRF qorunma:** Next.js built-in (Server Actions istifadə ediləndə avtomatik)
6. **Input validation:** Bütün form-larda Zod schema məcburidir
7. **Admin kod:** minimum 12 simvol, mixed case + rəqəmlər
8. **HTTPS məcburi:** Vercel bunu avtomatik təmin edir

---

## 10. Performans və SEO

1. **Image optimization:** Next.js `<Image>` komponenti + Supabase Storage transformations
2. **Lazy loading:** Məhsul gridlərində default aktiv
3. **Metadata:**
   - Hər məhsul səhifəsində dinamik `<title>`, `<meta description>`, `<meta og:image>`
   - JSON-LD structured data (`Product` schema)
4. **Sitemap:** `/sitemap.xml` avtomatik generasiya (next-sitemap)
5. **Robots.txt:** `/admin/*` disallow
6. **Core Web Vitals:** LCP < 2.5s, CLS < 0.1 hədəfi
7. **Font loading:** `next/font/google` ilə self-hosting

---

## 11. Environment Variables Şablonu

`.env.local`:

```bash
# Database
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Admin
ADMIN_ACCESS_CODE=

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=994XXXXXXXXX

# Azericard (placeholder olaraq buraxıla bilər)
AZERICARD_MERCHANT_ID=
AZERICARD_SECRET_KEY=
AZERICARD_GATEWAY_URL=

# Site
NEXT_PUBLIC_SITE_URL=https://jeylatekstil.az
```

---

## 12. İş Ardıcıllığı (Mərhələlər)

### ✅ Mərhələ 1: Kuruluş və MVP (Demo)

1. **Layihə setup:**
   ```bash
   npx create-next-app@latest jeyla-tekstil --typescript --tailwind --app --src-dir=false --import-alias="@/*"
   cd jeyla-tekstil
   npx shadcn-ui@latest init
   npm install @supabase/supabase-js @prisma/client zustand react-hook-form zod @hookform/resolvers next-intl lucide-react yet-another-react-lightbox
   npm install -D prisma
   ```

2. **shadcn komponentləri əlavə et:**
   ```bash
   npx shadcn-ui@latest add button card input label textarea select dialog sheet toast form table dropdown-menu
   ```

3. **Tailwind config** — yuxarıdakı rəng palitrasını əlavə et

4. **Font setup** — `next/font/google` ilə Playfair Display + Inter + Cormorant Garamond

5. **Layout komponentləri:** Header, Footer, LanguageSwitcher

6. **Ana səhifə** — Hero + kateqoriyalar grid + featured products (placeholder data ilə)

7. **Məhsul detal səhifəsi** — Gallery + info + CTA düymələri (mock data)

8. **Kolleksiya səhifəsi** — grid + sadə filter

9. **Admin login + dashboard skeleton**

10. **Admin məhsul əlavə formu** — UI-only (backend sonra)

**Demo hədəfi:** Sayt vizual olaraq tam hazır olsun, məhsullar mock data-dan gəlsin, admin panelinə kod ilə daxil olmaq mümkün olsun.

### ✅ Mərhələ 2: Backend və Real Funksionallıq

1. **Supabase layihəsi yarat** və DATABASE_URL al

2. **Prisma schema migration:**
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

3. **Seed data** — 3 kateqoriya + 10-15 nümunə məhsul

4. **API routes:**
   - `GET /api/products` — filter + pagination
   - `GET /api/products/[slug]`
   - `POST /api/products` (admin)
   - `PATCH /api/products/[id]` (admin)
   - `DELETE /api/products/[id]` (admin)
   - `POST /api/orders`
   - `POST /api/upload` (Supabase storage signed URL)

5. **Admin auth:** cookie-based session, middleware qorunma

6. **Supabase Storage** — product-images bucket, upload URL API

7. **Admin məhsul formu** — real backend ilə

8. **Frontend məhsulları DB-dən çəksin**

9. **Zustand səbət** — localStorage persist

10. **Checkout + sifariş yaratma**

11. **WhatsApp sifariş linki generator**

12. **Admin sifarişlər paneli**

### ✅ Mərhələ 3: Çoxdillilik + Ödəniş

1. **next-intl setup** — middleware, messages, routing

2. **Bütün UI mətnlərini messages faylına köçür**

3. **LanguageSwitcher komponent**

4. **Məhsul kartları və detal multilingual**

5. **Azericard inteqrasiya stub** — real gateway sonradan

6. **Email notification** (Resend və ya SendGrid — opsional)

### ✅ Mərhələ 4: Deployment və Optimizasiya

1. **Vercel deploy**

2. **Domain bağlama** (jeylatekstil.az və ya oxşar)

3. **SEO:** sitemap, robots, metadata, JSON-LD

4. **Analytics:** Vercel + GA4

5. **Performans testi** (Lighthouse)

6. **Backup strategiyası** (Supabase automated backups)

---

## 13. MVP (Demo) Üçün Dəqiq Tələb

İstifadəçi MVP mərhələsində **məhsul kataloqu + detal səhifəsi** fokusunu seçib. Ona görə Claude Code ilk dəfə işlədikdə bu prioritetlərə əməl etməlidir:

**MÜTLƏQ (MVP):**
- ✅ Next.js 14 + TypeScript + Tailwind + shadcn setup
- ✅ Ana səhifə (Hero + featured products)
- ✅ Kolleksiya səhifəsi (grid + sadə filter)
- ✅ Məhsul detal səhifəsi (gallery + tam info + CTA-lar)
- ✅ Header + Footer + naviqasiya
- ✅ Mock data (5-6 məhsul) ilə işləsin
- ✅ Responsive (mobil, tablet, desktop)
- ✅ Açıq bej/krem dizayn sistemi tamamilə tətbiq edilsin

**SONRAKI MƏRHƏLƏDƏ:**
- ⏳ Səbət + checkout (UI hazır, funksionallıq sonra)
- ⏳ Admin paneli (UI skeleton hazır, backend sonra)
- ⏳ Real database (Supabase + Prisma)
- ⏳ Çoxdillilik
- ⏳ Ödəniş inteqrasiyası
- ⏳ WhatsApp sifariş linkləri (bu asan, MVP-də də olsun)

---

## 14. Claude Code Üçün Son Təlimatlar

**İşə başlayarkən:**

1. Birinci `package.json`, `tailwind.config.ts`, `tsconfig.json` faylları qurulsun
2. Sonra layout və design system (rənglər, fontlar) tətbiq edilsin
3. Sonra komponentlər yuxarıdan aşağı (Header → Hero → ProductCard → ProductGallery)
4. Mock data `/lib/mock-data.ts` faylında saxlanılsın (sonra Supabase-ə köçürülsün)
5. Hər komponent TypeScript ilə tip edilmiş olsun
6. shadcn/ui komponentləri istifadə edildiyi yerdə override Tailwind ilə bej/krem temaya uyğunlaşdırılsın

**Dizayn detalları:**
- Düymələr: `rounded-none` və ya `rounded-sm` (premium, klassik hiss)
- Kartlar: hover-də subtle shadow + 1-2px translate
- Keçidlər: `transition-all duration-300 ease-out`
- Section padding: `py-20 md:py-28` (çox boşluq)
- Container: `max-w-7xl mx-auto px-6`

**Kod keyfiyyəti:**
- Server Components default, yalnız interaktivlik lazım olanda `"use client"`
- Server Actions form submit-lər üçün (admin panel)
- Loading states hər async komponentdə
- Error boundaries əsas səhifələrdə

**Placeholder şəkillər üçün:**
- Unsplash: "home textile", "curtains", "bedding"
- Hər kateqoriya üçün 5-6 yüksək keyfiyyətli şəkil seç
- `/public/placeholders/` qovluğunda saxla
- Sonradan admin panel üzərindən real şəkillər ilə əvəz olunacaq

---

## 15. Uğur Meyarları

Layihə bitəndə bunlar təmin edilməlidir:

- [ ] Lighthouse performans: 90+
- [ ] Lighthouse accessibility: 95+
- [ ] Lighthouse SEO: 100
- [ ] Bütün səhifələr mobildə mükəmməl görünsün
- [ ] 3 dildə tam işləsin
- [ ] Admin panel üzərindən 10-30 saniyə ərzində məhsul əlavə etmək mümkün olsun
- [ ] Səbətə əlavə → Checkout → Sifariş yaratma axışı 60 saniyədən az çəksin
- [ ] WhatsApp sifariş düyməsi bütün məhsul səhifələrində hazır çalışsın

---

**Sənəd sonu. Claude Code bu sənədi tam başa düşmək və mərhələ-mərhələ tətbiq etmək üçün hazırdır.**
