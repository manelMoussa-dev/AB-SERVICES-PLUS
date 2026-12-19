import Link from "next/link";
import Image from "next/image";
import { Target, Telescope, Gem, Check } from "lucide-react";
import PageHero, { SectionTitle } from "@/components/PageHero";
import { Reveal, Stagger, Item } from "@/components/Motion";

export const metadata = {
  title: "À propos",
  description: "Découvrez AB SERVICES+, sa mission, sa vision, ses valeurs et son fondateur Bouraoui Abdallah.",
};

const List = ({ items }) => (
  <ul className="mt-3 space-y-2">{items.map((i) => <li key={i} className="flex gap-2 text-sm"><Check size={18} className="mt-0.5 shrink-0 text-brand-gold" />{i}</li>)}</ul>
);

export default function About() {
  return (
    <>
      <PageHero title="À" accent="propos" text="Innovation, qualité, confiance et collaboration." />
      <section className="py-20">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow="Notre histoire" title="AB SERVICES+, des services pensés pour vous"
              text="AB SERVICES+ propose des services professionnels adaptés aux besoins des clients, en associant compétences, accompagnement et solutions innovantes. Notre approche repose sur l’écoute, la rigueur et la construction de relations durables avec nos clients et partenaires." />
          </Reveal>
          <Reveal><Image src="/logo.png" alt="AB SERVICES+" width={1536} height={1024} className="rounded-3xl border border-brand-line" /></Reveal>
        </div>
      </section>

      <section className="bg-brand-soft py-20">
        <div className="container-x">
          <Reveal><SectionTitle center eyebrow="Mission · Vision · Valeurs" title="Ce qui nous guide" /></Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {[[Target, "Mission", "Fournir des services fiables et innovants qui simplifient le quotidien de nos clients et soutiennent leur croissance."],
              [Telescope, "Vision", "Transformer les idées en solutions utiles, durables et créatrices de valeur."],
              [Gem, "Valeurs", "Innovation, qualité, confiance et collaboration."]].map(([I, t, d]) => (
              <Item key={t}><div className="card h-full"><div className="icon-box"><I /></div><h3 className="mb-1 text-lg font-bold">{t}</h3><p className="text-neutral-600">{d}</p></div></Item>
            ))}
          </Stagger>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal><div className="card h-full"><h3 className="text-lg font-bold">Engagement envers nos clients</h3><List items={["Écoute et analyse précise du besoin", "Communication claire et transparente", "Qualité et suivi des prestations"]} /></div></Reveal>
            <Reveal delay={0.1}><div className="card h-full"><h3 className="text-lg font-bold">Engagement envers nos partenaires</h3><List items={["Relations équitables et respectueuses", "Missions clairement définies", "Coordination et accompagnement"]} /></div></Reveal>
          </div>
        </div>
      </section>

      <section id="fondateur" className="py-20">
        <div className="container-x">
          <Reveal><SectionTitle center eyebrow="Le fondateur" title="Bouraoui Abdallah" /></Reveal>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border-4 border-brand shadow-card">
                <Image src="/fondateur.png" alt="Bouraoui Abdallah, fondateur de AB SERVICES+" fill sizes="(max-width: 1024px) 90vw, 448px" className="object-cover object-top" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="text-xl font-bold text-brand-gold">Fondateur de AB SERVICES+</h3>
              <p className="mb-6 mt-3 text-neutral-600">Bouraoui Abdallah est le fondateur de AB SERVICES+. À travers cette entreprise, il souhaite proposer des services professionnels adaptés aux besoins des clients, en associant compétences, accompagnement et solutions innovantes. Sa vision repose sur la qualité du service, la confiance et la construction de relations durables avec les clients et les partenaires.</p>
              <blockquote className="rounded-2xl border border-brand-gold border-l-[6px] border-l-brand bg-brand-soft p-7 text-lg italic">
                « L’innovation prend tout son sens lorsqu’elle répond à un besoin réel. Notre ambition est de transformer les idées en solutions utiles, durables et créatrices de valeur. »
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-brand-grad py-14 text-center">
        <Reveal className="container-x"><h2 className="mb-4 text-3xl font-extrabold">Travaillons ensemble</h2><Link href="/contact" className="btn btn-dark">Nous contacter</Link></Reveal>
      </section>
    </>
  );
}
