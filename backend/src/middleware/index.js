import jwt from 'jsonwebtoken';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import { env } from '../lib/core.js';

export const asyncH = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export function requireAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Authentification requise' });
  try {
    req.user = jwt.verify(token, env.jwtSecret);
    next();
  } catch {
    res.status(401).json({ error: 'Token invalide ou expiré' });
  }
}

// Validation zod : remplace req.body par la version nettoyée
export const validate = (schema) => (req, res, next) => {
  const r = schema.safeParse(req.body);
  if (!r.success) {
    return res.status(400).json({ error: 'Données invalides', details: r.error.flatten().fieldErrors });
  }
  req.body = r.data;
  next();
};

export const formLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { error: 'Trop de requêtes, réessayez plus tard.' } });
export const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { error: 'Trop de tentatives de connexion.' } });

const ALLOWED = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/png', 'image/jpeg', 'image/webp'];
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => (ALLOWED.includes(file.mimetype) ? cb(null, true) : cb(new Error('Format de fichier non autorisé'))),
});

export function notFound(_req, res) {
  res.status(404).json({ error: 'Route introuvable' });
}

export function errorHandler(err, _req, res, _next) {
  if (err.code === 'P2002') return res.status(409).json({ error: 'Cette valeur existe déjà' });
  if (err.code === 'P2025') return res.status(404).json({ error: 'Élément introuvable' });
  if (err.name === 'MulterError' || err.message === 'Format de fichier non autorisé') return res.status(400).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Erreur interne du serveur' });
}
