import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lightbulb, Star, ShieldCheck, Handshake, Target, Zap, Globe2 } from "lucide-react";
import { Reveal, Stagger, Item, Float } from "@/components/Motion";
import { SectionTitle } from "@/components/PageHero";
import { CATEGORIES } from "@/lib/data";

const VALUES = [
  [Lightbulb, "Innovation", "Des idées transformées en solutions utiles."],
  [Star, "Qualité", "Un service exigeant, du premier échange au suivi."],
  [ShieldCheck, "Confiance", "Transparence, fiabilité et engagement."],
  [Handshake, "Collaboration", "Greater Together : réussir ensemble."],
];
const WHY = [
  [Target, "Solutions sur mesure", "Chaque besoin est analysé pour proposer une réponse adaptée."],
  [Zap, "Réactivité", "Des échanges simples, rapides et un suivi clair."],
  [Globe2, "Réseau d’experts", "Un vivier de prestataires indépendants qualifiés."],
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-[#0d0d0d] bg-[radial-gradient(circle_at_80%_20%,rgba(255,193,7,.35),transparent_50%)] py-20 text-white lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
          <Reveal>
            <span className="mb-5 inline-block rounded-full border border-brand/40 bg-brand/15 px-4 py-1.5 text-sm font-semibold text-brand">AB SERVICES+</span>
            <h1 className="mb-5 text-4xl font-extrabold leading-[1.1] md:text-6xl">
              Innovative IT Services. <span className="bg-brand-grad bg-clip-text text-transparent">Greater Together.</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-neutral-300">
              Des solutions digitales, un réseau de prestataires et un accompagnement opérationnel pour faire avancer vos projets avec qualité et confiance.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/services" className="btn btn-primary">Découvrir nos services <ArrowRight size={18} /></Link>
              <Link href="/contact" className="btn border-white text-white hover:bg-white hover:text-black">Demander un devis</Link>
            </div>
          </Reveal>
          <Float>
            <div className="rounded-3xl bg-white p-7 shadow-[0_30px_60px_rgba(0,0,0,.5)]">
              <Image src="/logo.png" alt="Logo AB SERVICES+ : innovation et collaboration" width={1536} height={1024} priority />
            </div>
          </Float>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow="Qui sommes-nous" title="Un partenaire polyvalent pour vos besoins"
              text="AB SERVICES+ associe compétences, accompagnement et solutions innovantes pour répondre aux besoins réels de ses clients professionnels et particuliers, et construire des relations durables avec ses partenaires." />
            <Link href="/a-propos" className="btn btn-dark mt-6">Découvrir l’entreprise</Link>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {VALUES.map(([I, t, d]) => (
              <Item key={t}><div className="card h-full"><div className="icon-box"><I /></div><h3 className="mb-1 text-lg font-bold">{t}</h3><p className="text-sm text-neutral-600">{d}</p></div></Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-brand-soft py-20">
        <div className="container-x">
          <Reveal><SectionTitle center eyebrow="Domaines d’activité" title="Nos 4 pôles de services" text="Une offre complète pour accompagner votre activité, du digital aux opérations quotidiennes." /></Reveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Object.values(CATEGORIES).map((c) => (
              <Item key={c.key} className="h-full">
                <div className="card flex h-full flex-col">
                  <div className="icon-box"><c.icon /></div>
                  <h3 className="mb-2 text-lg font-bold">{c.label}</h3>
                  <p className="mb-4 flex-1 text-sm text-neutral-600">{c.blurb}</p>
                  <Link href={`/services#${c.key}`} className="btn btn-outline btn-sm self-start">En savoir plus</Link>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-ink py-12 text-center text-white">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["4", "pôles de services"], ["22", "prestations proposées"], ["100%", "engagement qualité"], ["+", "un réseau de partenaires en croissance"]].map(([n, l]) => (
            <div key={l}><strong className="block text-4xl text-brand">{n}</strong><span className="text-neutral-400">{l}</span></div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <Reveal><SectionTitle center eyebrow="Nos engagements" title="Pourquoi choisir AB SERVICES+ ?" /></Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {WHY.map(([I, t, d]) => (
              <Item key={t}><div className="card h-full"><div className="icon-box"><I /></div><h3 className="mb-1 text-lg font-bold">{t}</h3><p className="text-neutral-600">{d}</p></div></Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-brand-grad py-16 text-center">
        <Reveal className="container-x">
          <h2 className="mb-2 text-3xl font-extrabold">Un projet ? Parlons-en.</h2>
          <p>Décrivez votre besoin, nous revenons vers vous rapidement.</p>
          <Link href="/contact" className="btn btn-dark mt-5">Demander un devis</Link>
        </Reveal>
      </section>
    </>
  );
}
