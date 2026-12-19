import { Check } from "lucide-react";
import PageHero, { SectionTitle } from "@/components/PageHero";
import { PartnerForm } from "@/components/Forms";
import { Reveal } from "@/components/Motion";

export const metadata = {
  title: "Devenir partenaire",
  description: "Indépendants et prestataires : candidatez pour rejoindre le réseau de partenaires AB SERVICES+.",
};

export default function Partner() {
  return (
    <>
      <PageHero title="Devenir" accent="partenaire" text="Construisons ensemble : Greater Together." />
      <section className="py-16">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow="Programme partenaire" title="Rejoignez notre réseau" text="Vous êtes indépendant, prestataire ou professionnel ? Rejoignez AB SERVICES+ et collaborez sur des missions variées." />
            <ul className="mt-6 space-y-3">
              {["Accès à des missions adaptées à vos compétences", "Coordination et suivi assurés par notre équipe", "Relation transparente et durable", "Visibilité auprès de nos clients"].map((t) => (
                <li key={t} className="flex gap-2.5"><Check className="mt-0.5 shrink-0 text-brand-gold" size={20} />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}><PartnerForm /></Reveal>
        </div>
      </section>
    </>
  );
}
