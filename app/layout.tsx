import type { Metadata } from "next";
import { leagueSpartan, cormorant, inter, playfair } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Jeyla Tekstil — Evinizin İncə Toxunuşu",
    template: "%s · Jeyla Tekstil",
  },
  description:
    "Premium ev tekstili — pərdələr, yataq dəstləri və ev dekoru. Bakıda istehsal, Azərbaycanın hər yerinə çatdırılma.",
  keywords: ["ev tekstili", "pərdələr", "yataq dəstləri", "ev dekoru", "Bakı", "Jeyla"],
  metadataBase: new URL("https://jeylatekstil.az"),
  openGraph: {
    title: "Jeyla Tekstil — Evinizin İncə Toxunuşu",
    description:
      "Premium ev tekstili — pərdələr, yataq dəstləri və ev dekoru.",
    url: "https://jeylatekstil.az",
    siteName: "Jeyla Tekstil",
    locale: "az_AZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="az"
      className={cn(leagueSpartan.variable, playfair.variable, inter.variable, cormorant.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-gray-900 font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
