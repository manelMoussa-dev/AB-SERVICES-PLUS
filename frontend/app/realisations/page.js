import PageHero from "@/components/PageHero";
import ProjectsGrid from "@/components/ProjectsGrid";
import { getProjects } from "@/lib/api";

export const metadata = {
  title: "Nos réalisations",
  description: "Projets et prestations réalisés par AB SERVICES+ : digital, staffing, support opérationnel.",
};

export default async function Projects() {
  const projects = await getProjects();
  return (
    <>
      <PageHero title="Nos" accent="réalisations" text="Des projets concrets, classés par domaine d’activité." />
      <section className="py-16"><div className="container-x"><ProjectsGrid projects={projects} /></div></section>
    </>
  );
}
