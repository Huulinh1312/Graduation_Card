import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Montserrat, Space_Grotesk } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F294A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000")
  ),
  title: "Tốt Nghiệp Nha! | Thiệp Mời Lễ Tốt Nghiệp - Kinh Tế Vận Tải Biển (UTH)",
  description:
    "Thân mời bạn đến chung vui Lễ Tốt Nghiệp ngành Kinh tế Vận tải Biển — Trường ĐH Giao thông Vận tải TP.HCM (UTH) lúc 15:00 Chủ Nhật 27/12/2026 tại Số 02 Võ Oanh.",
  openGraph: {
    title: "TỐT NGHIỆP NHA! — Hải Trình Tốt Nghiệp UTH 2026",
    description:
      "Chuyến tàu thanh xuân chuẩn bị cập bến. Hẹn gặp bạn lúc 15:00 ngày 27/12/2026 tại UTH (02 Võ Oanh, P. Thạnh Mỹ Tây, TP.HCM).",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/images/uth-campus.jpg",
        width: 1200,
        height: 750,
        alt: "Thiệp mời Lễ Tốt Nghiệp UTH - Kinh tế Vận tải Biển",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TỐT NGHIỆP NHA! — Lễ Tốt Nghiệp UTH 2026",
    description:
      "15:00 — Chủ Nhật, ngày 27/12/2026 | Đại học Giao thông Vận tải TP.HCM (UTH)",
    images: ["/images/uth-campus.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${montserrat.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#E0F2FE] text-[#0F294A] font-sans antialiased selection:bg-[#F59E0B]/30 selection:text-[#0F294A] overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
