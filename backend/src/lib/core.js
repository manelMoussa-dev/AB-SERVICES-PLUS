import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import nodemailer from 'nodemailer';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'node:fs';
import path from 'node:path';

export const prisma = new PrismaClient();

export const env = {
  port: Number(process.env.PORT || 4000),
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  jwtExpires: process.env.JWT_EXPIRES_IN || '8h',
  frontend: process.env.FRONTEND_URL || 'http://localhost:3000',
  notifyTo: process.env.NOTIFY_TO || 'testtech065@gmail.com',
  isProd: process.env.NODE_ENV === 'production',
};

if (env.isProd && env.jwtSecret === 'dev-secret-change-me') {
  throw new Error('JWT_SECRET doit être défini en production');
}

// ---------- E-mails ----------
const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    })
  : null;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function sendMail({ to, subject, rows, replyTo, intro }) {
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #eee;border-radius:12px;overflow:hidden">
  <div style="background:#111;color:#FFC107;padding:16px 22px;font-weight:700">AB SERVICES+</div>
  <div style="padding:22px">${intro ? `<p>${esc(intro)}</p>` : ''}
  <table style="width:100%;border-collapse:collapse">${Object.entries(rows || {})
    .map(([k, v]) => `<tr><td style="padding:6px 8px;color:#777;vertical-align:top">${esc(k)}</td><td style="padding:6px 8px">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table></div></div>`;
  const msg = { from: process.env.MAIL_FROM || 'AB SERVICES+ <no-reply@localhost>', to, subject, html, replyTo };
  if (!transporter) {
    console.log('[mail:dev]', JSON.stringify({ to, subject, rows }, null, 2));
    return;
  }
  try {
    await transporter.sendMail(msg);
  } catch (e) {
    console.error('[mail:error]', e.message); // un e-mail raté ne doit pas faire échouer la requête
  }
}

// ---------- Fichiers (Cloudinary ou disque local) ----------
const hasCloudinary = !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
if (hasCloudinary) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}
export const uploadDir = path.resolve('uploads');

export async function storeFile(file, folder = 'ab-services') {
  if (!file) return null;
  if (hasCloudinary) {
    return await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder, resource_type: 'auto' }, (err, r) => (err ? reject(err) : resolve(r.secure_url)))
        .end(file.buffer);
    });
  }
  fs.mkdirSync(uploadDir, { recursive: true });
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${path.extname(file.originalname).toLowerCase()}`;
  fs.writeFileSync(path.join(uploadDir, name), file.buffer);
  return `/uploads/${name}`;
}

export const slugify = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
