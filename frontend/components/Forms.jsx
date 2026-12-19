"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { request } from "@/lib/api";
import { CATEGORIES } from "@/lib/data";

function Field({ label, name, error, children, required }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}{required && " *"}</label>
      {children}
      {error && <p className="err">{error}</p>}
    </div>
  );
}

const MAX = 5 * 1024 * 1024;

function useForm(submitFn) {
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | loading | ok | error
  const [msg, setMsg] = useState("");
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const errs = {};
    form.querySelectorAll("[required]").forEach((el) => {
      if (el.type === "checkbox" ? !el.checked : !String(el.value).trim()) errs[el.name] = el.type === "checkbox" ? "Consentement requis." : "Champ obligatoire.";
      else if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) errs[el.name] = "E-mail invalide.";
    });
    const file = fd.get("cv");
    if (file && file.size) {
      if (file.size > MAX) errs.cv = "Fichier trop volumineux (5 Mo max).";
      else if (!/\.(pdf|docx?|png|jpe?g|webp)$/i.test(file.name)) errs.cv = "Formats acceptés : PDF, DOC, DOCX, PNG, JPG.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setState("loading");
    try {
      await submitFn(fd);
      form.reset();
      setState("ok");
    } catch (err) {
      setMsg(err.status === 429 ? "Trop de demandes. Réessayez dans quelques minutes." : err instanceof TypeError ? "Serveur injoignable. Réessayez plus tard." : err.message);
      setState("error");
    }
  }
  return { errors, state, msg, onSubmit };
}

const Consent = ({ error }) => (
  <div>
    <label className="flex items-start gap-2.5 text-sm">
      <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-brand-gold" />
      <span>J’accepte que mes données soient traitées pour répondre à ma demande, conformément à la <Link href="/confidentialite" className="underline">politique de confidentialité</Link>.</span>
    </label>
    {error && <p className="err">{error}</p>}
  </div>
);

function Status({ state, msg, ok }) {
  if (state === "ok") return <div role="status" className="flex items-start gap-2 rounded-xl border border-green-600 bg-green-50 p-4 font-semibold text-green-800"><CheckCircle2 className="shrink-0" /> {ok}</div>;
  if (state === "error") return <div role="alert" className="rounded-xl border border-red-500 bg-red-50 p-4 font-semibold text-red-700">{msg}</div>;
  return null;
}

const Submit = ({ state, children }) => (
  <button type="submit" disabled={state === "loading"} className="btn btn-primary">
    {state === "loading" && <Loader2 className="animate-spin" size={18} />} {children}
  </button>
);

const Honeypot = () => <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />;

const wrap = "relative space-y-5 rounded-2xl border border-brand-line bg-white p-7 shadow-card";

export function ContactForm({ defaultCategory = "", defaultSubject = "" }) {
  const f = useForm(async (fd) => {
    const b = Object.fromEntries(fd);
    const type = b.type;
    const payload = {
      firstName: b.firstName, lastName: b.lastName, email: b.email, phone: b.phone, company: b.company,
      subject: b.subject, message: b.message, website: b.website, consent: !!b.consent,
    };
    if (type === "quote") await request("/quotes", { method: "POST", body: { ...payload, category: b.category || undefined } });
    else await request("/contact", { method: "POST", body: payload });
  });
  return (
    <form onSubmit={f.onSubmit} noValidate className={wrap}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Prénom" name="firstName" required error={f.errors.firstName}><input id="firstName" name="firstName" required className="input" autoComplete="given-name" /></Field>
        <Field label="Nom" name="lastName" required error={f.errors.lastName}><input id="lastName" name="lastName" required className="input" autoComplete="family-name" /></Field>
        <Field label="E-mail" name="email" required error={f.errors.email}><input id="email" name="email" type="email" required className="input" autoComplete="email" /></Field>
        <Field label="Téléphone" name="phone"><input id="phone" name="phone" type="tel" className="input" autoComplete="tel" /></Field>
      </div>
      <Field label="Entreprise (si applicable)" name="company"><input id="company" name="company" className="input" autoComplete="organization" /></Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Type de demande" name="type" required>
          <select id="type" name="type" className="input" defaultValue="quote">
            <option value="quote">Demande de devis</option>
            <option value="contact">Demande de renseignements</option>
          </select>
        </Field>
        <Field label="Catégorie de service" name="category">
          <select id="category" name="category" className="input" defaultValue={defaultCategory}>
            <option value="">Non précisée</option>
            {Object.entries(CATEGORIES).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Sujet" name="subject" required error={f.errors.subject}><input id="subject" name="subject" required defaultValue={defaultSubject} className="input" /></Field>
      <Field label="Message" name="message" required error={f.errors.message}><textarea id="message" name="message" required rows={5} className="input resize-y" /></Field>
      <Honeypot />
      <Consent error={f.errors.consent} />
      <Submit state={f.state}>Envoyer</Submit>
      <Status state={f.state} msg={f.msg} ok="Merci ! Votre demande a bien été envoyée. Vous allez recevoir un e-mail de confirmation." />
    </form>
  );
}

const SKILLS = ["Développement web / logiciel", "Data / BI / Power BI", "Support & maintenance IT", "Intervention sur site", "Administratif / coordination", "Autre"];

export function PartnerForm() {
  const f = useForm(async (fd) => {
    if (!fd.get("cv")?.size) fd.delete("cv");
    fd.set("consent", fd.get("consent") ? "true" : "");
    await request("/applications", { method: "POST", body: fd, form: true });
  });
  return (
    <form onSubmit={f.onSubmit} noValidate className={wrap}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Prénom" name="firstName" required error={f.errors.firstName}><input id="firstName" name="firstName" required className="input" /></Field>
        <Field label="Nom" name="lastName" required error={f.errors.lastName}><input id="lastName" name="lastName" required className="input" /></Field>
        <Field label="E-mail" name="email" required error={f.errors.email}><input id="email" name="email" type="email" required className="input" /></Field>
        <Field label="Téléphone" name="phone" required error={f.errors.phone}><input id="phone" name="phone" type="tel" required className="input" /></Field>
        <Field label="Domaine de compétence" name="skill" required error={f.errors.skill}>
          <select id="skill" name="skill" required className="input" defaultValue="">
            <option value="" disabled>Choisir…</option>
            {SKILLS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Années d’expérience" name="experience" required error={f.errors.experience}><input id="experience" name="experience" type="number" min="0" max="60" required className="input" /></Field>
      </div>
      <Field label="Présentez-vous" name="message" required error={f.errors.message}><textarea id="message" name="message" required rows={5} className="input resize-y" /></Field>
      <Field label="CV ou portfolio (PDF, DOC, PNG, JPG – 5 Mo max)" name="cv" error={f.errors.cv}><input id="cv" name="cv" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp" className="input" /></Field>
      <Honeypot />
      <Consent error={f.errors.consent} />
      <Submit state={f.state}>Envoyer ma candidature</Submit>
      <Status state={f.state} msg={f.msg} ok="Merci ! Votre candidature a bien été envoyée. Nous l’étudions et revenons vers vous." />
    </form>
  );
}
