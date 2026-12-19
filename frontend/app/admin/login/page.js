"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";
import { request, auth } from "@/lib/api";

export default function Login() {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget);
    try {
      const { token } = await request("/auth/login", { method: "POST", body: { email: fd.get("email"), password: fd.get("password") } });
      auth.set(token);
      router.push("/admin");
    } catch (e2) {
      setErr(e2 instanceof TypeError ? "Serveur injoignable." : e2.message);
    } finally { setBusy(false); }
  }
  return (
    <section className="grid min-h-[70vh] place-items-center bg-brand-soft px-4 py-16">
      <form onSubmit={submit} className="w-full max-w-sm space-y-5 rounded-2xl border border-brand-line bg-white p-8 shadow-card">
        <div className="icon-box mx-auto"><Lock /></div>
        <h1 className="text-center text-2xl font-extrabold">Espace administrateur</h1>
        <div><label className="label" htmlFor="email">E-mail</label><input id="email" name="email" type="email" required autoComplete="username" className="input" /></div>
        <div><label className="label" htmlFor="password">Mot de passe</label><input id="password" name="password" type="password" required autoComplete="current-password" className="input" /></div>
        {err && <p role="alert" className="err text-sm">{err}</p>}
        <button disabled={busy} className="btn btn-primary w-full">{busy && <Loader2 className="animate-spin" size={18} />} Se connecter</button>
      </form>
    </section>
  );
}
