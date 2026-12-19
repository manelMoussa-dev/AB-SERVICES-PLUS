"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderKanban } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { FILES } from "@/lib/api";

export default function ProjectsGrid({ projects }) {
  const [f, setF] = useState("ALL");
  const shown = projects.filter((p) => f === "ALL" || p.category === f);
  const tabs = [["ALL", "Tous"], ...Object.entries(CATEGORIES).map(([k, c]) => [k, c.label])];
  const src = (u) => (u?.startsWith("/uploads") ? FILES + u : u);
  return (
    <>
      <div className="mb-9 flex flex-wrap justify-center gap-2.5">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setF(k)} aria-pressed={f === k}
            className={`rounded-full border-2 border-ink px-5 py-2 font-semibold transition ${f === k ? "bg-ink text-brand" : "bg-white hover:bg-ink hover:text-brand"}`}>{l}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article layout key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="card">
              <div className="mb-4 grid h-44 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-neutral-800 to-black text-brand">
                {p.imageUrl ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={src(p.imageUrl)} alt={p.title} className="h-full w-full object-cover" loading="lazy" /> : <FolderKanban size={48} />}
              </div>
              <span className="mb-2 inline-block rounded-full bg-brand-soft px-3 py-0.5 text-xs font-bold text-brand-dark">{CATEGORIES[p.category]?.label}</span>
              <h3 className="mb-1 text-lg font-bold">{p.title}</h3>
              <p className="text-neutral-600">{p.description}</p>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {!shown.length && <p className="text-center text-neutral-500">Aucun projet dans cette catégorie pour le moment.</p>}
    </>
  );
}
