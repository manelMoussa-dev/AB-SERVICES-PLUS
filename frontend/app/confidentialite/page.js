import PageHero from "@/components/PageHero";
export const metadata = { title: "Politique de confidentialité" };
export default function Page() {
  return (<>
    <PageHero title="Politique de" accent="confidentialité" />
    <section className="py-14"><div className="container-x max-w-3xl space-y-4 text-neutral-600">
      <p className="rounded-xl border border-dashed border-brand-gold bg-brand-soft p-4 text-sm">Modèle à adapter et à faire valider juridiquement.</p>
      <h2 className="text-xl font-bold text-ink">Données collectées</h2><p>Via les formulaires : identité, coordonnées, entreprise, message, CV ou portfolio éventuel.</p>
      <h2 className="text-xl font-bold text-ink">Finalité</h2><p>Traiter vos demandes de renseignements, de devis et vos candidatures partenaires.</p>
      <h2 className="text-xl font-bold text-ink">Vos droits (RGPD)</h2><p>Accès, rectification, suppression, opposition : écrivez-nous via la page Contact.</p>
      <h2 className="text-xl font-bold text-ink">Cookies</h2><p>Ce site n’utilise aucun cookie de suivi. Un bandeau de consentement sera ajouté si des outils d’analyse sont activés.</p>
    </div></section></>);
}
