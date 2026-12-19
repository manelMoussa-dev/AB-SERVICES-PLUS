import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Stagger, Item } from "@/components/Motion";
import { getServices } from "@/lib/api";
import { CATEGORIES, ICONS } from "@/lib/data";
import { Sparkles } from "lucide-react";

export const metadata = {
  title: "Nos services",
  description: "Digital & IT, Business & Staffing, On-site & Operational, Business Support : toutes les prestations AB SERVICES+.",
};

export default async function Services() {
  const services = await getServices();
  return (
    <>
      <PageHero title="Nos" accent="services" text="Quatre pôles complémentaires pour répondre à l’ensemble de vos besoins." />
      <section className="py-16">
        <div className="container-x">
          <div className="flex flex-wrap justify-center gap-3">
            {Object.values(CATEGORIES).map((c) => (
              <a key={c.key} href={`#${c.key}`} className="btn btn-outline btn-sm">{c.letter}. {c.label}</a>
            ))}
          </div>
          {Object.entries(CATEGORIES).map(([code, c]) => {
            const list = services.filter((s) => s.category === code);
            if (!list.length) return null;
            return (
              <div key={code} id={c.key} className="scroll-mt-28">
                <div className="mb-6 mt-16 flex items-center gap-3.5">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-xl font-extrabold text-brand">{c.letter}</span>
                  <h2 className="text-2xl font-extrabold md:text-3xl">{c.label}</h2>
                </div>
                <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((s) => {
                    const Icon = ICONS[s.icon] || Sparkles;
                    return (
                      <Item key={s.id} className="h-full">
                        <article className="card flex h-full flex-col">
                          <div className="icon-box"><Icon /></div>
                          <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
                          <p className="flex-1 text-neutral-600">{s.description}</p>
                          <Link href={`/contact?category=${code}&subject=${encodeURIComponent(s.title)}`} className="btn btn-primary btn-sm mt-5 self-start">Demander un devis</Link>
                        </article>
                      </Item>
                    );
                  })}
                </Stagger>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
