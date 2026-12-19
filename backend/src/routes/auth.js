import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma, env } from '../lib/core.js';
import { asyncH, validate, loginLimiter, requireAuth } from '../middleware/index.js';

const r = Router();

r.post('/login', loginLimiter, validate(z.object({ email: z.string().trim().email(), password: z.string().min(1) })),
  asyncH(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { email: req.body.email.toLowerCase() } });
    // Comparaison toujours effectuée pour limiter l'énumération de comptes
    const ok = await bcrypt.compare(req.body.password, user?.password || '$2a$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidi');
    if (!user || !ok) return res.status(401).json({ error: 'Identifiants incorrects' });
    const token = jwt.sign({ sub: user.id, email: user.email, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpires });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  }));

r.get('/me', requireAuth, asyncH(async (req, res) => {
  const u = await prisma.user.findUnique({ where: { id: req.user.sub }, select: { id: true, email: true, name: true, role: true } });
  if (!u) return res.status(401).json({ error: 'Utilisateur introuvable' });
  res.json(u);
}));

r.post('/change-password', requireAuth, validate(z.object({ current: z.string(), next: z.string().min(10).max(100) })),
  asyncH(async (req, res) => {
    const u = await prisma.user.findUnique({ where: { id: req.user.sub } });
    if (!u || !(await bcrypt.compare(req.body.current, u.password))) return res.status(400).json({ error: 'Mot de passe actuel incorrect' });
    await prisma.user.update({ where: { id: u.id }, data: { password: await bcrypt.hash(req.body.next, 12) } });
    res.json({ ok: true });
  }));

export default r;
