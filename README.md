# AB SERVICES+ — site web

- `frontend/` : Next.js 14 (App Router) + React + Tailwind CSS + Framer Motion + Lucide React
- `backend/`  : Node.js + Express + Prisma + PostgreSQL (JWT, Nodemailer, Swagger, Cloudinary optionnel)
- `site/`     : ancienne maquette HTML statique (peut être supprimée)

## Démarrage local
```bash
# 1. Backend
cd backend
cp .env.example .env        # puis adapter DATABASE_URL, JWT_SECRET, SMTP_*, ADMIN_*
npm install
npx prisma db push          # crée les tables (ou: npm run db:migrate)
npm run db:seed             # admin + 22 services + projets d'exemple
npm run dev                 # http://localhost:4000/api  — docs Swagger : /api/docs

# 2. Frontend
cd ../frontend
npm install
npm run dev                 # http://localhost:3000   — admin : /admin/login
```

## Variables importantes
Backend `.env` : `DATABASE_URL`, `JWT_SECRET` (obligatoire en prod), `FRONTEND_URL` (CORS, séparer par virgules),
`SMTP_*` + `NOTIFY_TO` (sans SMTP, les e-mails s'affichent dans la console), `CLOUDINARY_*` (sinon fichiers dans `backend/uploads`), `ADMIN_*`.
Frontend `.env.local` : `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`.

## Déploiement
- Frontend → Vercel (dossier racine `frontend`, variables `NEXT_PUBLIC_*`).
- Backend → Render (dossier `backend`, build `npm install && npx prisma generate && npx prisma db push`, start `npm start`) + PostgreSQL managé.
  Les fichiers locaux de Render sont éphémères : configurez Cloudinary en production.

## À personnaliser
Coordonnées, adresse/carte et réseaux sociaux dans `frontend/lib/data.js` (objet `SITE`) ; mentions légales et politique de confidentialité (modèles) ; photo du fondateur dans `frontend/app/a-propos/page.js`.
**Changez le mot de passe admin** (`ADMIN_PASSWORD` avant le seed, ou `POST /api/auth/change-password`).
