import "./globals.css";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "AB SERVICES+ | Innovative IT Services. Greater Together.", template: "%s | AB SERVICES+" },
  description: "AB SERVICES+ : services informatiques, solutions digitales, mise en relation de prestataires, support opérationnel et administratif.",
  keywords: ["services informatiques", "création de sites web", "assistance informatique", "solutions digitales", "services aux entreprises", "coordination de prestations"],
  openGraph: { title: "AB SERVICES+", description: "Innovative IT Services. Greater Together.", images: ["/logo.png"], type: "website", locale: "fr_FR" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[999] focus:bg-black focus:px-4 focus:py-2 focus:text-white">Aller au contenu</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Link href="/contact" className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand-grad px-5 py-3.5 font-bold text-ink shadow-xl transition hover:scale-105">
          <MessageCircle size={20} /> Contact rapide
        </Link>
      </body>
    </html>
  );
}
