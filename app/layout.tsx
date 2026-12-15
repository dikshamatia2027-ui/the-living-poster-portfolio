import type { Metadata, Viewport } from "next";
import { Anek_Latin, Londrina_Solid, Mansalva } from "next/font/google";
import { CursorRing } from "@/components/CursorRing";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import { baseUrl } from "@/lib/url";
import "./globals.css";

const display = Londrina_Solid({ weight: "900", subsets: ["latin"], variable: "--font-display" });
const body = Anek_Latin({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const hand = Mansalva({ weight: "400", subsets: ["latin"], variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: `${site.name}, brand and marketing`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#faf1de" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <CursorRing />
      </body>
    </html>
  );
}
