import { FALLBACK_SERVICES, FALLBACK_PROJECTS } from "./data";

export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
export const FILES = API.replace(/\/api$/, "");

// Lecture côté serveur (pages publiques) avec repli sur les données statiques si l'API est indisponible
async function getList(path, fallback) {
  try {
    const r = await fetch(`${API}${path}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    if (!r.ok) throw new Error();
    const d = await r.json();
    return d.length ? d : fallback;
  } catch {
    return fallback;
  }
}
export const getServices = () => getList("/services", FALLBACK_SERVICES);
export const getProjects = () => getList("/projects", FALLBACK_PROJECTS);

// Appels côté navigateur
export async function request(path, { method = "GET", body, token, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body && !form) headers["Content-Type"] = "application/json";
  const res = await fetch(`${API}${path}`, { method, headers, body: form ? body : body ? JSON.stringify(body) : undefined });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const e = new Error(data.error || "Erreur serveur");
    e.status = res.status;
    e.details = data.details;
    throw e;
  }
  return data;
}

export const auth = {
  get: () => (typeof window === "undefined" ? null : localStorage.getItem("abs_token")),
  set: (t) => localStorage.setItem("abs_token", t),
  clear: () => localStorage.removeItem("abs_token"),
};
