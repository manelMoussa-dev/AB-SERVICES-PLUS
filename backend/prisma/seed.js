import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const SERVICES = {
  DIGITAL: [
    ['Globe', 'Sites web', 'Création et développement de sites web.'],
    ['Code2', 'Applications', "Développement d'applications et de solutions logicielles."],
    ['Wrench', 'Maintenance IT', 'Maintenance et assistance informatique.'],
    ['Layers', 'Solutions digitales', 'Solutions digitales pour les entreprises.'],
    ['Database', 'Data & BI', 'Analyse de données et Business Intelligence.'],
    ['BarChart3', 'Power BI', 'Création de tableaux de bord et rapports Power BI.'],
    ['Rocket', 'Transformation digitale', 'Accompagnement dans les projets de transformation digitale.'],
  ],
  STAFFING: [
    ['Link2', 'Mise en relation', 'Mise en relation entre entreprises et prestataires indépendants.'],
    ['UserSearch', 'Identification de profils', 'Identification de profils adaptés aux besoins des clients.'],
    ['Network', 'Coordination des intervenants', 'Coordination des intervenants.'],
    ['Search', 'Recherche de compétences', 'Accompagnement dans la recherche de compétences.'],
    ['ClipboardCheck', 'Suivi des missions', 'Suivi des missions et des collaborations.'],
  ],
  ONSITE: [
    ['HardHat', 'Assistance sur site', 'Assistance technique sur site.'],
    ['ShieldCheck', 'Support opérationnel', 'Interventions et support opérationnel.'],
    ['Workflow', 'Coordination des prestations', 'Coordination des prestations.'],
    ['Building2', 'Activités quotidiennes', 'Accompagnement des activités quotidiennes des clients.'],
    ['CalendarCheck', 'Suivi des interventions', 'Organisation et suivi des interventions.'],
  ],
  SUPPORT: [
    ['FileText', 'Assistance administrative', 'Assistance administrative.'],
    ['KanbanSquare', 'Coordination de projets', 'Coordination de projets.'],
    ['Compass', 'Accompagnement organisationnel', 'Accompagnement organisationnel.'],
    ['ListChecks', 'Gestion des activités', 'Assistance dans la gestion des activités.'],
    ['Lightbulb', 'Conseil opérationnel', 'Support et conseil opérationnel.'],
  ],
};

async function main() {
  const email = (process.env.ADMIN_EMAIL || 'admin@abservicesplus.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 10) {
    throw new Error('Définissez ADMIN_PASSWORD (10 caractères minimum) dans backend/.env avant le seed.');
  }
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, password: await bcrypt.hash(password, 12), name: process.env.ADMIN_NAME || 'Administrateur' },
  });

  if ((await prisma.service.count()) === 0) {
    for (const [category, list] of Object.entries(SERVICES)) {
      for (const [i, [icon, title, description]] of list.entries()) {
        await prisma.service.create({ data: { slug: slug(title), title, description, icon, category, position: i } });
      }
    }
  }
  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: [
        { title: 'Site vitrine & e-commerce', description: "Conception d'un site responsive avec espace d'administration.", category: 'DIGITAL' },
        { title: 'Tableau de bord Power BI', description: 'Suivi des indicateurs clés et reporting automatisé.', category: 'DIGITAL' },
        { title: "Constitution d'équipe projet", description: 'Identification et coordination de prestataires indépendants.', category: 'STAFFING' },
        { title: 'Assistance technique sur site', description: 'Interventions et support opérationnel chez le client.', category: 'ONSITE' },
        { title: 'Coordination de projet', description: 'Pilotage et suivi administratif d’une mission multi-intervenants.', category: 'SUPPORT' },
      ],
    });
  }
  console.log(`Seed OK. Admin : ${email}`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
