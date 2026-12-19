import PageHero from "@/components/PageHero";
export const metadata = { title: "Mentions légales" };
export default function Page() {
  return (<>
    <PageHero title="Mentions" accent="légales" />
    <section className="py-14"><div className="container-x max-w-3xl space-y-4 text-neutral-600">
      <p className="rounded-xl border border-dashed border-brand-gold bg-brand-soft p-4 text-sm">Modèle à compléter et à faire valider : il reste à ajouter le numéro SIRET et l’e-mail de contact définitif.</p>
      <h2 className="text-xl font-bold text-ink">Éditeur</h2><p>AB SERVICES+ – Entrepreneur individuel, créée le 2 mai 2018. Dirigeant : Bouraoui Abdallah.<br />Adresse : 26 rue Amédée VII Comte Rouge, 06000 Nice.<br />Téléphone : +33 7 65 51 00 82.<br />SIRET : à compléter.</p>
      <h2 className="text-xl font-bold text-ink">Hébergeur</h2><p>Frontend : Vercel. Backend : Render. (à confirmer)</p>
      <h2 className="text-xl font-bold text-ink">Propriété intellectuelle</h2><p>Le logo, les textes et les visuels sont la propriété de AB SERVICES+.</p>
    </div></section></>);
}
