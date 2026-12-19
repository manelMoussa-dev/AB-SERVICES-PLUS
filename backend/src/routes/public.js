import { Router } from 'express';
import { z } from 'zod';
import { prisma, sendMail, storeFile, env } from '../lib/core.js';
import { asyncH, validate, formLimiter, upload } from '../middleware/index.js';

const r = Router();
const Category = z.enum(['DIGITAL', 'STAFFING', 'ONSITE', 'SUPPORT']);
const str = (max = 200) => z.string().trim().min(1).max(max);
const opt = (max = 200) => z.string().trim().max(max).optional().transform((v) => v || undefined);
const consent = z.union([z.literal(true), z.literal('true'), z.literal('on')], { errorMap: () => ({ message: 'Consentement requis' }) });

// ---- Catalogue ----
r.get('/services', asyncH(async (req, res) => {
  const where = { published: true, ...(req.query.category ? { category: String(req.query.category).toUpperCase() } : {}) };
  res.json(await prisma.service.findMany({ where, orderBy: [{ category: 'asc' }, { position: 'asc' }, { id: 'asc' }] }));
}));

r.get('/projects', asyncH(async (req, res) => {
  const where = { published: true, ...(req.query.category ? { category: String(req.query.category).toUpperCase() } : {}) };
  res.json(await prisma.project.findMany({ where, orderBy: { createdAt: 'desc' } }));
}));

// ---- Clients : création ou mise à jour par e-mail ----
const upsertClient = (d) =>
  prisma.client.upsert({
    where: { email: d.email.toLowerCase() },
    update: { firstName: d.firstName, lastName: d.lastName, phone: d.phone, company: d.company },
    create: { firstName: d.firstName, lastName: d.lastName, email: d.email.toLowerCase(), phone: d.phone, company: d.company },
  });

const person = {
  firstName: str(80), lastName: str(80),
  email: z.string().trim().email().max(160),
  phone: opt(40), company: opt(120),
  website: z.string().optional(), // honeypot anti-spam
  consent,
};

// ---- Demande de devis ----
const quoteSchema = z.object({
  ...person,
  serviceId: z.coerce.number().int().positive().optional(),
  category: Category.optional(),
  subject: str(160), message: str(4000),
});
r.post('/quotes', formLimiter, validate(quoteSchema), asyncH(async (req, res) => {
  const d = req.body;
  if (d.website) return res.status(201).json({ ok: true });
  const client = await upsertClient(d);
  const q = await prisma.quote.create({
    data: { clientId: client.id, serviceId: d.serviceId, category: d.category, subject: d.subject, message: d.message },
  });
  await sendMail({
    to: env.notifyTo, replyTo: d.email, subject: `[Devis #${q.id}] ${d.subject}`,
    rows: { Nom: `${d.firstName} ${d.lastName}`, Email: d.email, Téléphone: d.phone, Entreprise: d.company, Catégorie: d.category, Message: d.message },
  });
  await sendMail({ to: d.email, subject: 'Nous avons bien reçu votre demande de devis', intro: `Bonjour ${d.firstName}, merci pour votre demande. Notre équipe vous répondra très prochainement.`, rows: { Référence: `#${q.id}`, Sujet: d.subject } });
  res.status(201).json({ ok: true, id: q.id });
}));

// ---- Message de contact ----
const contactSchema = z.object({ ...person, subject: str(160), message: str(4000) });
r.post('/contact', formLimiter, validate(contactSchema), asyncH(async (req, res) => {
  const d = req.body;
  if (d.website) return res.status(201).json({ ok: true });
  const client = await upsertClient(d);
  const m = await prisma.contactMessage.create({ data: { clientId: client.id, subject: d.subject, message: d.message } });
  await sendMail({
    to: env.notifyTo, replyTo: d.email, subject: `[Contact #${m.id}] ${d.subject}`,
    rows: { Nom: `${d.firstName} ${d.lastName}`, Email: d.email, Téléphone: d.phone, Entreprise: d.company, Message: d.message },
  });
  await sendMail({ to: d.email, subject: 'Nous avons bien reçu votre message', intro: `Bonjour ${d.firstName}, merci de nous avoir contactés. Nous vous répondrons très vite.`, rows: { Sujet: d.subject } });
  res.status(201).json({ ok: true, id: m.id });
}));

// ---- Candidature partenaire (multipart, CV optionnel) ----
const appSchema = z.object({
  firstName: str(80), lastName: str(80),
  email: z.string().trim().email().max(160),
  phone: opt(40),
  skill: str(160),
  experience: z.coerce.number().int().min(0).max(60).default(0),
  message: str(4000),
  website: z.string().optional(),
  consent,
});
r.post('/applications', formLimiter, upload.single('cv'), validate(appSchema), asyncH(async (req, res) => {
  const d = req.body;
  if (d.website) return res.status(201).json({ ok: true });
  const cvUrl = await storeFile(req.file, 'ab-services/cv');
  const partner = await prisma.partner.upsert({
    where: { email: d.email.toLowerCase() },
    update: { firstName: d.firstName, lastName: d.lastName, phone: d.phone, skill: d.skill, experience: d.experience },
    create: { firstName: d.firstName, lastName: d.lastName, email: d.email.toLowerCase(), phone: d.phone, skill: d.skill, experience: d.experience },
  });
  const a = await prisma.application.create({ data: { partnerId: partner.id, message: d.message, cvUrl } });
  await sendMail({
    to: env.notifyTo, replyTo: d.email, subject: `[Candidature #${a.id}] ${d.firstName} ${d.lastName} – ${d.skill}`,
    rows: { Nom: `${d.firstName} ${d.lastName}`, Email: d.email, Téléphone: d.phone, Compétence: d.skill, Expérience: `${d.experience} an(s)`, CV: cvUrl, Message: d.message },
  });
  await sendMail({ to: d.email, subject: 'Votre candidature AB SERVICES+', intro: `Bonjour ${d.firstName}, nous avons bien reçu votre candidature et l’étudions avec attention.` });
  res.status(201).json({ ok: true, id: a.id });
}));

// ---- Newsletter ----
r.post('/newsletter', formLimiter, validate(z.object({ email: z.string().trim().email().max(160) })), asyncH(async (req, res) => {
  await prisma.newsletter.upsert({ where: { email: req.body.email.toLowerCase() }, update: {}, create: { email: req.body.email.toLowerCase() } });
  res.status(201).json({ ok: true });
}));

export default r;
