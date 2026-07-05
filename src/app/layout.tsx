import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "متجري | تسوق أفضل المنتجات بأفضل الأسعار",
  description:
    "اكتشف مجموعة واسعة من المنتجات عالية الجودة مع عروض حصرية وتوصيل سريع لجميع الولايات. تسوق إلكترونيات، أزياء، منزل ومطبخ والمزيد.",
  keywords: [
    "متجر إلكتروني",
    "تسوق أونلاين",
    "إلكترونيات",
    "أزياء",
    "عروض",
    "خصومات",
  ],
  openGraph: {
    title: "متجري | تسوق أفضل المنتجات بأفضل الأسعار",
    description:
      "اكتشف مجموعة واسعة من المنتجات عالية الجودة مع عروض حصرية وتوصيل سريع",
    type: "website",
    locale: "ar_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
