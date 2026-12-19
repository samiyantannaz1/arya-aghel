import type { Metadata } from "next";
import { Inter, Syncopate, Vazirmatn } from "next/font/google";
import "./globals.css";
import ContactFloat from "@/components/ContactFloat";
import Footer from "@/components/Footer";
import GoldenGlow from "@/components/GoldenGlow";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/i18n/LanguageContext";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const syncopate = Syncopate({
  variable: "--font-syncopate",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Arya Aghel | Architecture & Design",
    template: "%s | Arya Aghel",
  },
  description: "Architecture and interior design by Arya Aghel.",
};

// قبل از رندر، زبان ذخیره‌شده را روی <html> می‌گذارد تا جهت صفحه نپرد
const initLang = `try{if(localStorage.getItem("lang")==="fa"){var h=document.documentElement;h.lang="fa";h.dir="rtl"}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${inter.variable} ${syncopate.variable} ${vazirmatn.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initLang }} />
      </head>
      <body>
        <LanguageProvider>
          <GoldenGlow />
          <Navbar />
          {children}
          <Footer />
          <ContactFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}
