import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Oranova — From Peel to Possibility | Bioplastik Kulit Jeruk Siap PSPK 2",
  description:
    "Kantong belanja bioplastik dari kulit jeruk UMKM untuk ritel modern. Dilengkapi data ketertelusuran emisi Scope 3 siap audit PSPK 1 & PSPK 2.",
  keywords: [
    "Oranova",
    "bioplastik kulit jeruk",
    "PSPK 2",
    "Scope 3 emissions",
    "circular economy",
    "NYBPC 2027",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#F2A65A]/30 selection:text-[#1F2A37]">
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
