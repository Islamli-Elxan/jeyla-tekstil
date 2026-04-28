import fs from "fs";

const data = JSON.parse(fs.readFileSync("scripts/nav-strings-unique.json", "utf8"));
// Manual translations: Turkish -> Azerbaijani
const manual = {
  "Nevresim Takımı": "Nəvəsim dəsti",
  "Tek Kişilik Nevresim Takımı": "Tək nəfərlik nəvəsim dəsti",
  "Çift Kişilik Nevresim Takımı": "İki nəfərlik nəvəsim dəsti",
  "King Size Nevresim Takımı": "King size nəvəsim dəsti",
  "Nevresim Seti": "Nəvəsim komplekti",
  "Çarşaf": "Çarşaf",
  "Tek Kişilik Çarşaf": "Tək nəfərlik çarşaf",
  "Çift Kişilik Çarşaf": "İki nəfərlik çarşaf",
  "King & Queen Size Çarşaf": "King və Queen ölçülü çarşaf",
  "Yorgan": "Yorğan",
  "Bambu Yorgan": "Bambu yorğan",
  "Kaz Tüyü Yorgan": "Qaz tükü yorğan",
  "Tek Kişilik Yorgan": "Tək nəfərlik yorğan",
  "Çift Kişilik Yorgan": "İki nəfərlik yorğan",
  "King Size Yorgan": "King size yorğan",
  "Yatak Örtüsü": "Yataq örtüsü",
  "Tek Kişilik Yatak Örtüsü": "Tək nəfərlik yataq örtüsü",
  "Çift Kişilik Yatak Örtüsü": "İki nəfərlik yataq örtüsü",
  "Yastık": "Yastıq",
  "Silikon Yastık": "Silikon yastıq",
  "Bambu Yastık": "Bambu yastıq",
  "Yastık Kılıfı": "Yastıq üzü",
  "Yastık Alezi": "Yastıq altlığı",
  "Uyku Seti": "Yuxu dəsti",
  "Tek Kişilik Uyku Seti": "Tək nəfərlik yuxu dəsti",
  "Çift Kişilik Uyku Seti": "İki nəfərlik yuxu dəsti",
  "Alez": "Alez",
  "Tek Kişilik Alez": "Tək nəfərlik alez",
  "Çift Kişilik Alez": "İki nəfərlik alez",
  "Fitted Alez": "Fitted alez",
  "King Size Alez": "King size alez",
  "Battaniye": "Battaniyə",
  "Tek Kişilik Battaniye": "Tək nəfərlik battaniyə",
  "Çift Kişilik Battaniye": "İki nəfərlik battaniyə",
  "Pike": "Pike",
  "Tek Kişilik Pike": "Tək nəfərlik pike",
  "Çift Kişilik Pike": "İki nəfərlik pike",
  "Pike Takımı": "Pike dəsti",
  "Çeyiz Setleri": "Cəhiz dəstləri",
  "Hazır Perde": "Hazır pərdə",
  "Fon Perde": "Fon pərdə",
  "Tül Perde": "Tül pərdə",
  "Çocuk Odası Perdeleri": "Uşaq otağı pərdələri",
  "Kendi Perdeni Tasarla": "Öz pərdənizi sifariş edin",
  "Bebek Yatak Odası": "Körpə yataq otağı",
  "Bebek Nevresim Takımı": "Körpə nəvəsim dəsti",
  "Bebek Battaniye ve Pike": "Körpə battaniyə və pike",
  "Bebek Yastık & Yorgan & Alez": "Körpə yastığı, yorğan və alez",
  "Bebek Banyo": "Körpə hamamı",
  "Bebek Panço": "Körpə panço",
  "Çocuk Yatak Odası": "Uşaq yataq otağı",
  "Çocuk Nevresim Takımı": "Uşaq nəvəsim dəsti",
  "Çocuk Battaniye ve Pike": "Uşaq battaniyə və pike",
  "Çocuk Banyo": "Uşaq hamamı",
  "Çocuk/Genç Bornoz": "Uşaq və yeniyetmə bornozu",
  "Havlu": "Dəsmal",
  "El Yüz Havlusu": "Üz dəsmalı",
  "Banyo Havlusu": "Hamam dəsmalı",
  "Hamam Havlu Seti": "Hamam dəsmal dəsti",
  "Bornoz": "Bornoz",
  "Kadın Bornoz": "Qadın bornozu",
  "Erkek Bornoz": "Kişi bornozu",
  "Aile/Bornoz Seti": "Ailə bornoz dəsti",
  "Banyo Aksesuarları": "Hamam aksessuarları",
  "Oda Kokusu & Sprey": "Otaq ətri və sprey",
  "Çamaşır Sepeti / Çok Amaçlı Sepet": "Paltar səbəti / çoxməqsədli səbət",
  "Banyo Seti": "Hamam dəsti",
  "Banyo Paspası": "Hamam paspası",
  "Dekoratif Aksesuar": "Dekorativ aksessuar",
  "Mumluk & Şamdan": "Şamlıq və şamdan",
  "Obje & Biblo": "Dekorativ suvenir",
  "Abajur": "Abajur",
  "Vazo": "Vaza",
  "Dekoratif Sepet": "Dekorativ səbət",
  "Dekoratif Tepsi": "Dekorativ servis lövhəsi",
  "Kırlent": "Dekorativ yastıq",
  "Çerçeve": "Çərçivə",
  "Halı & Kilim": "Xalça və kilim",
  "Futbol Kulüpleri": "Futbol klubları",
  "Diğer Lisanslar": "Digər lisenziyalar",
};

const menus = {
  "2. ÜRÜNE %50 AZ ÖDE": "2-ci məhsula %50 az ödə",
  "YATAK ODASI": "YATAQ OTAĞI",
  "PERDE": "PƏRDƏ",
  "ANINDA PERDE": "ANINDA PƏRDƏ",
  "BEBEK & ÇOCUK": "KÖRPƏ & UŞAQ",
  "BANYO ": "HAMAM",
  "DEKORASYON": "DEKORASİYA",
  "LİSANSLI MARKALAR": "LİSENZİYALI BRENDLƏR",
};

for (const t of data.texts) {
  if (!manual[t]) manual[t] = t; // brands / Disney keep
}

const lines = [];
lines.push(`/** Avtomatik xəritə (scripts/emit-tr-to-az.mjs) + əl ilə düzəlişlər */`);
lines.push(`export const AZ_MENU_NAME: Record<string, string> = ${JSON.stringify(menus, null, 2)};`);
lines.push(`export const AZ_LINK_TEXT: Record<string, string> = ${JSON.stringify(manual, null, 2)};`);
lines.push(`export function azMenuName(tr: string): string {`);
lines.push(`  const k = tr.trim();`);
lines.push(`  return AZ_MENU_NAME[tr] ?? AZ_MENU_NAME[k] ?? azLinkText(tr);`);
lines.push(`}`);
lines.push(`export function azLinkText(tr: string): string {`);
lines.push(`  return AZ_LINK_TEXT[tr] ?? tr;`);
lines.push(`}`);
lines.push(`export const AZ_SEARCH_PLACEHOLDER = "Evinizə yaraşacaq məhsulları axtarın";`);
lines.push(`export const AZ_SCROLL_TEXTS = [`);
lines.push(`  "İlk alışda xüsusi %10 endirim kodu: XOŞGƏLDIN10",`);
lines.push(`  "1000 AZN və üzəri sifarişdə çatdırılma pulsuz",`);
lines.push(`  "Seçilmiş lisenziyalı məhsullarda endirim kodu: 23NİSAN",`);
lines.push(`] as const;`);

fs.writeFileSync("lib/trToAz.ts", lines.join("\n"));
console.log("wrote lib/trToAz.ts");
