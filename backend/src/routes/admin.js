import { Router } from 'express';
import { z } from 'zod';
import { prisma, slugify, storeFile } from '../lib/core.js';
import { asyncH, validate, requireAuth, upload } from '../middleware/index.js';

const r = Router();
r.use(requireAuth);

const Category = z.enum(['DIGITAL', 'STAFFING', 'ONSITE', 'SUPPORT']);
const Status = z.enum(['NEW', 'IN_PROGRESS', 'DONE', 'REJECTED']);
const id = (req) => Number(req.params.id);

r.get('/stats', asyncH(async (_req, res) => {
  const [quotes, messages, applications, partners, clients, services, projects, subscribers, newQuotes, newMessages, newApplications] = await Promise.all([
    prisma.quote.count(), prisma.contactMessage.count(), prisma.application.count(), prisma.partner.count(), prisma.client.count(),
    prisma.service.count(), prisma.project.count(), prisma.newsletter.count(),
    prisma.quote.count({ where: { status: 'NEW' } }), prisma.contactMessage.count({ where: { status: 'NEW' } }), prisma.application.count({ where: { status: 'NEW' } }),
  ]);
  res.json({ quotes, messages, applications, partners, clients, services, projects, subscribers, newQuotes, newMessages, newApplications });
}));

// ---------- Services ----------
const serviceSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(2).max(1000),
  icon: z.string().trim().max(40).default('Sparkles'),
  category: Category,
  position: z.coerce.number().int().default(0),
  published: z.boolean().default(true),
});
r.get('/services', asyncH(async (_req, res) => res.json(await prisma.service.findMany({ orderBy: [{ category: 'asc' }, { position: 'asc' }] }))));
r.post('/services', validate(serviceSchema), asyncH(async (req, res) => {
  const slug = `${slugify(req.body.title)}-${Date.now().toString(36)}`;
  res.status(201).json(await prisma.service.create({ data: { ...req.body, slug } }));
}));
r.put('/services/:id', validate(serviceSchema.partial()), asyncH(async (req, res) => res.json(await prisma.service.update({ where: { id: id(req) }, data: req.body }))));
r.delete('/services/:id', asyncH(async (req, res) => { await prisma.service.delete({ where: { id: id(req) } }); res.status(204).end(); }));

// ---------- Projets ----------
const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().min(2).max(2000),
  category: Category,
  imageUrl: z.string().trim().max(500).nullable().optional(),
  published: z.boolean().default(true),
});
r.get('/projects', asyncH(async (_req, res) => res.json(await prisma.project.findMany({ orderBy: { createdAt: 'desc' } }))));
r.post('/projects', validate(projectSchema), asyncH(async (req, res) => res.status(201).json(await prisma.project.create({ data: req.body }))));
r.put('/projects/:id', validate(projectSchema.partial()), asyncH(async (req, res) => res.json(await prisma.project.update({ where: { id: id(req) }, data: req.body }))));
r.delete('/projects/:id', asyncH(async (req, res) => { await prisma.project.delete({ where: { id: id(req) } }); res.status(204).end(); }));
// Upload d'image (Cloudinary ou local) -> renvoie l'URL
r.post('/upload', upload.single('file'), asyncH(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Fichier manquant' });
  res.status(201).json({ url: await storeFile(req.file, 'ab-services/images') });
}));

// ---------- Demandes reçues ----------
const statusBody = validate(z.object({ status: Status }));

r.get('/quotes', asyncH(async (_req, res) => res.json(await prisma.quote.findMany({ include: { client: true, service: { select: { title: true } } }, orderBy: { createdAt: 'desc' } }))));
r.patch('/quotes/:id', statusBody, asyncH(async (req, res) => res.json(await prisma.quote.update({ where: { id: id(req) }, data: { status: req.body.status } }))));
r.delete('/quotes/:id', asyncH(async (req, res) => { await prisma.quote.delete({ where: { id: id(req) } }); res.status(204).end(); }));

r.get('/messages', asyncH(async (_req, res) => res.json(await prisma.contactMessage.findMany({ include: { client: true }, orderBy: { createdAt: 'desc' } }))));
r.patch('/messages/:id', statusBody, asyncH(async (req, res) => res.json(await prisma.contactMessage.update({ where: { id: id(req) }, data: { status: req.body.status } }))));
r.delete('/messages/:id', asyncH(async (req, res) => { await prisma.contactMessage.delete({ where: { id: id(req) } }); res.status(204).end(); }));

r.get('/applications', asyncH(async (_req, res) => res.json(await prisma.application.findMany({ include: { partner: true }, orderBy: { createdAt: 'desc' } }))));
r.patch('/applications/:id', statusBody, asyncH(async (req, res) => res.json(await prisma.application.update({ where: { id: id(req) }, data: { status: req.body.status } }))));
r.delete('/applications/:id', asyncH(async (req, res) => { await prisma.application.delete({ where: { id: id(req) } }); res.status(204).end(); }));

r.get('/clients', asyncH(async (_req, res) => res.json(await prisma.client.findMany({ orderBy: { createdAt: 'desc' } }))));
r.get('/partners', asyncH(async (_req, res) => res.json(await prisma.partner.findMany({ orderBy: { createdAt: 'desc' } }))));
r.get('/newsletter', asyncH(async (_req, res) => res.json(await prisma.newsletter.findMany({ orderBy: { createdAt: 'desc' } }))));

export default r;
