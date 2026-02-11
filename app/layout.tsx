import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WAQIB - Web Accessibility Intelligence Bureau | واقب - مكتب ذكاء إتاحة الويب",
  description: "Professional web accessibility assessment platform based on WCAG 2.1 standards | منصة احترافية لتقييم إتاحة الويب بناءً على معايير WCAG 2.1",
  keywords: ["accessibility", "WCAG", "WAI", "web accessibility", "إتاحة", "معايير الإتاحة"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cairo.variable} antialiased`}
      >
        <AuthProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
