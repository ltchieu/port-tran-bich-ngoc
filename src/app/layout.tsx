import type { Metadata } from "next";
import localFont from "next/font/local";
import { GFS_Didot, Great_Vibes } from "next/font/google";
import "./globals.css";

// 1. Load Local Fonts
const acuminPro = localFont({
  src: [
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-Semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/font/AcuminPro/fontvn.com-AcuminPro-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-acumin",
});

const brittanySignature = localFont({
  src: "../../public/font/BrittanySignature/BrittanySignature.ttf",
  variable: "--font-brittany",
});

// 2. Load Google Fonts
const gfsDidot = GFS_Didot({
  variable: "--font-didot",
  subsets: ["greek"],
  weight: ["400"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Trần Bích Ngọc",
  description: "Personal Portfolio of Trần Bích Ngọc (Jenly) — Communication, Public Relations, Event, and Content Creator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${acuminPro.variable} ${brittanySignature.variable} ${gfsDidot.variable} ${greatVibes.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#191919] font-sans selection:bg-[#0057FF] selection:text-white">
        {children}
      </body>
    </html>
  );
}
