import { Mail, Phone, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import { ContactForm } from "@/components/Forms";
import { Reveal } from "@/components/Motion";
import { SITE } from "@/lib/data";

export const metadata = {
  title: "Contact et demande de devis",
  description: "Contactez AB SERVICES+ pour un renseignement ou un devis.",
};

export default function Contact({ searchParams }) {
  const cat = ["DIGITAL", "STAFFING", "ONSITE", "SUPPORT"].includes(searchParams?.category) ? searchParams.category : "";
  return (
    <>
      <PageHero title="Contact &" accent="devis" text="Une question, un projet ? Écrivez-nous." />
      <section className="py-16">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <Reveal><ContactForm defaultCategory={cat} defaultSubject={String(searchParams?.subject || "").slice(0, 160)} /></Reveal>
          <Reveal delay={0.1}>
            <h2 className="title">Nos coordonnées</h2><span className="bar" />
            <ul className="mt-6 space-y-5">
              {[[Mail, "E-mail", SITE.email], [Phone, "Téléphone", SITE.phone], [MapPin, "Adresse", SITE.address]].map(([I, l, v]) => (
                <li key={l} className="flex items-center gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-grad"><I size={20} /></span>
                  <div><strong>{l}</strong><br />{v}</div>
                </li>
              ))}
            </ul>
            <iframe title="Localisation AB SERVICES+" loading="lazy" className="mt-6 h-64 w-full rounded-2xl border-0"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
