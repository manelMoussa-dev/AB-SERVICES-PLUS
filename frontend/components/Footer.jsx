import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE, CATEGORIES } from "@/lib/data";
import Newsletter from "./Newsletter";

// Lucide ne fournit plus les logos de marques : SVG simples intégrés
const Svg = ({ d }) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={d} /></svg>);
const Linkedin = () => <Svg d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3zM9.75 9.75h3.83v1.57h.06c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.78 2.66 4.78 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z" />;
const Facebook = () => <Svg d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.7H7.6v3.3h2.8V22z" />;
const Instagram = () => <Svg d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm5.1-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />;

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] pb-6 pt-16 text-neutral-400">
      <div className="container-x grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Image src="/logo.png" alt="AB SERVICES+" width={1536} height={1024} className="mb-4 h-16 w-auto rounded-lg bg-white px-2.5 py-1.5" />
          <p>Innovative IT Services. Greater Together.<br />Des services professionnels fondés sur la qualité, la confiance et la collaboration.</p>
          <div className="mt-4 flex gap-2.5">
            {[[Linkedin, "LinkedIn", SITE.social.linkedin], [Facebook, "Facebook", SITE.social.facebook], [Instagram, "Instagram", SITE.social.instagram]].map(([I, n, h]) => (
              <a key={n} href={h} aria-label={n} className="grid h-9 w-9 place-items-center rounded-full bg-neutral-900 text-brand transition hover:bg-brand hover:text-ink"><I /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3.5 font-bold text-brand">Navigation</h4>
          <ul className="space-y-2">
            {[["/", "Accueil"], ["/a-propos", "À propos"], ["/services", "Services"], ["/realisations", "Réalisations"], ["/partenaire", "Devenir partenaire"], ["/contact", "Contact"]].map(([h, t]) => (
              <li key={h}><Link href={h} className="hover:text-brand">{t}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3.5 font-bold text-brand">Nos services</h4>
          <ul className="space-y-2">
            {Object.values(CATEGORIES).map((c) => (
              <li key={c.key}><Link href={`/services#${c.key}`} className="hover:text-brand">{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3.5 font-bold text-brand">Contact</h4>
          <ul className="space-y-2">
            <li className="flex gap-2"><Mail size={18} className="mt-0.5 shrink-0" />{SITE.email}</li>
            <li className="flex gap-2"><Phone size={18} className="mt-0.5 shrink-0" />{SITE.phone}</li>
            <li className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0" />{SITE.address}</li>
          </ul>
          <Newsletter />
        </div>
      </div>
      <div className="container-x mt-10 flex flex-wrap justify-between gap-3 border-t border-neutral-800 pt-5 text-sm">
        <span>© {new Date().getFullYear()} AB SERVICES+. Tous droits réservés.</span>
        <span className="flex gap-4">
          <Link href="/mentions-legales" className="hover:text-brand">Mentions légales</Link>
          <Link href="/confidentialite" className="hover:text-brand">Confidentialité</Link>
        </span>
      </div>
    </footer>
  );
}
