"use client";
import { useState } from "react";
import { request } from "@/lib/api";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    setState("loading");
    try {
      await request("/newsletter", { method: "POST", body: { email } });
      setState("ok");
      setEmail("");
    } catch {
      setState("error");
    }
  }
  return (
    <form onSubmit={submit} className="mt-5">
      <label htmlFor="nl" className="mb-1.5 block text-sm text-neutral-300">Newsletter</label>
      <div className="flex gap-2">
        <input id="nl" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Votre e-mail"
          className="min-w-0 flex-1 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-white outline-none focus:border-brand" />
        <button disabled={state === "loading"} className="rounded-lg bg-brand px-3 py-2 text-sm font-bold text-ink disabled:opacity-60">OK</button>
      </div>
      {state === "ok" && <p className="mt-1.5 text-xs text-green-400">Merci, vous êtes inscrit(e) !</p>}
      {state === "error" && <p className="mt-1.5 text-xs text-red-400">Inscription impossible pour le moment.</p>}
    </form>
  );
}
