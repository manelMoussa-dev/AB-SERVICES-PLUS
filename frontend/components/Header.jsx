"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  ["/", "Accueil"],
  ["/a-propos", "À propos"],
  ["/services", "Services"],
  ["/realisations", "Réalisations"],
  ["/partenaire", "Devenir partenaire"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const cls = (href) =>
    `rounded-full px-3.5 py-2 text-[.95rem] font-semibold transition ${path === href ? "bg-brand-soft text-brand-dark" : "hover:bg-brand-soft hover:text-brand-dark"}`;
  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-[78px] items-center justify-between">
        <Link href="/" aria-label="AB SERVICES+ accueil">
          <Image src="/logo.png" alt="Logo AB SERVICES+" width={1536} height={1024} priority className="h-14 w-auto" />
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([h, t]) => (
            <Link key={h} href={h} className={cls(h)}>{t}</Link>
          ))}
          <Link href="/contact" className="ml-2 rounded-full bg-ink px-4 py-2 text-[.95rem] font-semibold text-brand transition hover:bg-brand-gold hover:text-ink">
            Contact / Devis
          </Link>
        </nav>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-brand-line bg-white lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4 text-center">
              {[...LINKS, ["/contact", "Contact / Devis"]].map(([h, t]) => (
                <Link key={h} href={h} onClick={() => setOpen(false)} className={cls(h)}>{t}</Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
