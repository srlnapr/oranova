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
  title: "Oranova Sustainability Accounting Ledger — From Peel to Possibility",
  description:
    "Ekosistem kemasan bioplastik kulit jeruk terintegrasi Oranova Sustainability Accounting Ledger. Dilengkapi sertifikat dampak berisi data Scope 3 dan emisi yang dihindari, dirancang untuk mendukung audit PSPK 1 & PSPK 2.",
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
