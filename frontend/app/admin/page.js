"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, FileText, Mail, Users, Layers, FolderKanban, LogOut, Trash2, Pencil, Plus, ExternalLink } from "lucide-react";
import { request, auth, FILES } from "@/lib/api";
import { CATEGORIES, ICONS } from "@/lib/data";

const STATUS = { NEW: "Nouveau", IN_PROGRESS: "En cours", DONE: "Traité", REJECTED: "Refusé" };
const TABS = [
  ["stats", "Aperçu", LayoutDashboard], ["quotes", "Devis", FileText], ["messages", "Messages", Mail],
  ["applications", "Candidatures", Users], ["services", "Services", Layers], ["projects", "Projets", FolderKanban],
];
const fmt = (d) => new Date(d).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

export default function Admin() {
  const router = useRouter();
  const [tab, setTab] = useState("stats");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const token = typeof window !== "undefined" ? auth.get() : null;

  const call = useCallback(async (path, opts) => {
    try { return await request(path, { ...opts, token: auth.get() }); }
    catch (e) {
      if (e.status === 401) { auth.clear(); router.replace("/admin/login"); }
      throw e;
    }
  }, [router]);

  const load = useCallback(async () => {
    setError(""); setData(null);
    try { setData(await call(`/admin/${tab}`)); } catch (e) { setError(e.message); }
  }, [tab, call]);

  useEffect(() => { if (!auth.get()) router.replace("/admin/login"); else load(); }, [load, router]);
  if (!token && typeof window !== "undefined" && !auth.get()) return null;

  const setStatus = async (kind, id, status) => { await call(`/admin/${kind}/${id}`, { method: "PATCH", body: { status } }); load(); };
  const remove = async (kind, id) => { if (confirm("Supprimer définitivement cet élément ?")) { await call(`/admin/${kind}/${id}`, { method: "DELETE" }); load(); } };

  return (
    <div className="container-x py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">Administration</h1>
        <button className="btn btn-outline btn-sm" onClick={() => { auth.clear(); router.push("/admin/login"); }}><LogOut size={16} /> Déconnexion</button>
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {TABS.map(([k, l, I]) => (
          <button key={k} onClick={() => setTab(k)} className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold ${tab === k ? "bg-ink text-brand" : "hover:bg-brand-soft"}`}><I size={16} />{l}</button>
        ))}
      </div>
      {error && <p className="err mb-4 text-sm">{error}</p>}
      {!data && !error && <p className="text-neutral-500">Chargement…</p>}
      {data && tab === "stats" && <Stats s={data} />}
      {data && tab === "quotes" && (
        <Inbox rows={data} kind="quotes" onStatus={setStatus} onDelete={remove}
          who={(r) => r.client} title={(r) => r.subject} extra={(r) => [r.category && CATEGORIES[r.category]?.label, r.service?.title].filter(Boolean).join(" · ")} />
      )}
      {data && tab === "messages" && <Inbox rows={data} kind="messages" onStatus={setStatus} onDelete={remove} who={(r) => r.client} title={(r) => r.subject} />}
      {data && tab === "applications" && (
        <Inbox rows={data} kind="applications" onStatus={setStatus} onDelete={remove} who={(r) => r.partner} title={(r) => `${r.partner.skill} · ${r.partner.experience} an(s)`}
          extra={(r) => r.cvUrl && <a className="inline-flex items-center gap-1 text-brand-dark underline" href={r.cvUrl.startsWith("/") ? FILES + r.cvUrl : r.cvUrl} target="_blank" rel="noreferrer">CV / portfolio <ExternalLink size={14} /></a>} />
      )}
      {data && tab === "services" && <Crud kind="services" rows={data} call={call} reload={load} />}
      {data && tab === "projects" && <Crud kind="projects" rows={data} call={call} reload={load} />}
    </div>
  );
}

function Stats({ s }) {
  const items = [["Nouveaux devis", s.newQuotes], ["Nouveaux messages", s.newMessages], ["Nouvelles candidatures", s.newApplications], ["Clients", s.clients], ["Partenaires", s.partners], ["Services", s.services], ["Projets", s.projects], ["Abonnés newsletter", s.subscribers]];
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([l, n]) => (<div key={l} className="card"><strong className="block text-4xl text-brand-gold">{n}</strong><span className="text-neutral-600">{l}</span></div>))}
    </div>
  );
}

function Inbox({ rows, kind, onStatus, onDelete, who, title, extra }) {
  if (!rows.length) return <p className="text-neutral-500">Aucun élément pour le moment.</p>;
  return (
    <div className="space-y-4">
      {rows.map((r) => {
        const p = who(r);
        return (
          <article key={r.id} className="card hover:translate-y-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-bold">{title(r)}</h3>
                <p className="text-sm text-neutral-600">{p.firstName} {p.lastName} · <a className="underline" href={`mailto:${p.email}`}>{p.email}</a>{p.phone && ` · ${p.phone}`}{p.company && ` · ${p.company}`}</p>
                <p className="text-xs text-neutral-400">#{r.id} · {fmt(r.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <select aria-label="Statut" value={r.status} onChange={(e) => onStatus(kind, r.id, e.target.value)} className="input !w-auto !py-1.5 text-sm">
                  {Object.entries(STATUS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
                <button aria-label="Supprimer" onClick={() => onDelete(kind, r.id)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 size={18} /></button>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-neutral-700">{r.message}</p>
            {extra && <div className="mt-2 text-sm text-neutral-500">{extra(r)}</div>}
          </article>
        );
      })}
    </div>
  );
}

function Crud({ kind, rows, call, reload }) {
  const isService = kind === "services";
  const empty = isService ? { title: "", description: "", icon: "Sparkles", category: "DIGITAL", position: 0, published: true } : { title: "", description: "", category: "DIGITAL", imageUrl: "", published: true };
  const [form, setForm] = useState(null);
  const [err, setErr] = useState("");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function save(e) {
    e.preventDefault(); setErr("");
    const { id, slug, createdAt, updatedAt, ...body } = form;
    if (!isService) body.imageUrl = body.imageUrl || null;
    if (isService) body.position = Number(body.position) || 0;
    try {
      await call(id ? `/admin/${kind}/${id}` : `/admin/${kind}`, { method: id ? "PUT" : "POST", body });
      setForm(null); reload();
    } catch (e2) { setErr(e2.message + (e2.details ? " – " + Object.keys(e2.details).join(", ") : "")); }
  }
  async function upload(file) {
    if (!file) return;
    const fd = new FormData(); fd.append("file", file);
    try { const { url } = await call("/admin/upload", { method: "POST", body: fd, form: true }); set("imageUrl", url); } catch (e) { setErr(e.message); }
  }
  async function del(id) { if (confirm("Supprimer ?")) { await call(`/admin/${kind}/${id}`, { method: "DELETE" }); reload(); } }

  return (
    <div>
      <button className="btn btn-primary btn-sm mb-6" onClick={() => setForm(empty)}><Plus size={16} /> Ajouter</button>
      {form && (
        <form onSubmit={save} className="card mb-8 space-y-4 hover:translate-y-0">
          <h3 className="font-bold">{form.id ? "Modifier" : "Nouveau"} {isService ? "service" : "projet"}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label">Titre</label><input required className="input" value={form.title} onChange={(e) => set("title", e.target.value)} /></div>
            <div><label className="label">Catégorie</label>
              <select className="input" value={form.category} onChange={(e) => set("category", e.target.value)}>{Object.entries(CATEGORIES).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}</select></div>
          </div>
          <div><label className="label">Description</label><textarea required rows={3} className="input" value={form.description} onChange={(e) => set("description", e.target.value)} /></div>
          {isService ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">Icône (Lucide)</label><select className="input" value={form.icon} onChange={(e) => set("icon", e.target.value)}>{Object.keys(ICONS).map((i) => <option key={i}>{i}</option>)}</select></div>
              <div><label className="label">Position</label><input type="number" className="input" value={form.position} onChange={(e) => set("position", e.target.value)} /></div>
            </div>
          ) : (
            <div><label className="label">Image</label>
              <div className="flex flex-wrap items-center gap-3"><input type="file" accept="image/*" onChange={(e) => upload(e.target.files[0])} />
                <input className="input flex-1" placeholder="ou URL d'image" value={form.imageUrl || ""} onChange={(e) => set("imageUrl", e.target.value)} /></div></div>
          )}
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-brand-gold" checked={form.published} onChange={(e) => set("published", e.target.checked)} /> Publié sur le site</label>
          {err && <p className="err">{err}</p>}
          <div className="flex gap-3"><button className="btn btn-dark btn-sm">Enregistrer</button><button type="button" className="btn btn-outline btn-sm" onClick={() => setForm(null)}>Annuler</button></div>
        </form>
      )}
      <div className="overflow-x-auto rounded-2xl border border-brand-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-soft"><tr><th className="p-3">Titre</th><th className="p-3">Catégorie</th><th className="p-3">Publié</th><th className="p-3" /></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-brand-line">
                <td className="p-3 font-semibold">{r.title}</td>
                <td className="p-3">{CATEGORIES[r.category]?.label}</td>
                <td className="p-3">{r.published ? "Oui" : "Non"}</td>
                <td className="p-3 text-right">
                  <button aria-label="Modifier" className="rounded-lg p-2 hover:bg-brand-soft" onClick={() => setForm(r)}><Pencil size={16} /></button>
                  <button aria-label="Supprimer" className="rounded-lg p-2 text-red-600 hover:bg-red-50" onClick={() => del(r.id)}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
