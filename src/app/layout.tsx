import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, League_Spartan } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { event, siteUrl } from "@/lib/event";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const spartan = League_Spartan({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-spartan", display: "swap" });

const description = `You're invited to ${event.name}, the ${event.title}. Sign in with KingsChat and your pass is issued on KingsPass straight away.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${event.name} · ${event.title}`, template: `%s · ${event.name}` },
  description,
  openGraph: { title: `${event.name} · ${event.title}`, description, images: ["/images/new-jerusalem.jpg"], type: "website" },
  twitter: { card: "summary_large_image", title: event.name, description, images: ["/images/new-jerusalem.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0b0a24" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${spartan.variable}`}>
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
