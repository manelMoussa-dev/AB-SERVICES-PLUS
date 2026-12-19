import {
  Globe, Code2, Wrench, Layers, Database, BarChart3, Rocket, Link2, UserSearch, Network, Search,
  ClipboardCheck, HardHat, ShieldCheck, Workflow, Building2, CalendarCheck, FileText, KanbanSquare,
  Compass, ListChecks, Lightbulb, Sparkles, Laptop, Handshake, Wrench as Tools, ClipboardList,
} from "lucide-react";

export const ICONS = {
  Globe, Code2, Wrench, Layers, Database, BarChart3, Rocket, Link2, UserSearch, Network, Search,
  ClipboardCheck, HardHat, ShieldCheck, Workflow, Building2, CalendarCheck, FileText, KanbanSquare,
  Compass, ListChecks, Lightbulb, Sparkles,
};

export const CATEGORIES = {
  DIGITAL: { key: "digital", letter: "A", label: "Digital & IT Services", icon: Laptop, blurb: "Sites web, applications, data, Power BI et transformation digitale." },
  STAFFING: { key: "staffing", letter: "B", label: "Business & Staffing Services", icon: Handshake, blurb: "Mise en relation, profils adaptés et suivi des missions." },
  ONSITE: { key: "onsite", letter: "C", label: "On-site & Operational Services", icon: Tools, blurb: "Assistance technique sur site et support opérationnel." },
  SUPPORT: { key: "support", letter: "D", label: "Business Support Services", icon: ClipboardList, blurb: "Assistance administrative, coordination et conseil." },
};

const S = (category, items) => items.map(([icon, title, description], i) => ({ id: `${category}-${i}`, icon, title, description, category }));
export const FALLBACK_SERVICES = [
  ...S("DIGITAL", [
    ["Globe", "Sites web", "Création et développement de sites web."],
    ["Code2", "Applications", "Développement d'applications et de solutions logicielles."],
    ["Wrench", "Maintenance IT", "Maintenance et assistance informatique."],
    ["Layers", "Solutions digitales", "Solutions digitales pour les entreprises."],
    ["Database", "Data & BI", "Analyse de données et Business Intelligence."],
    ["BarChart3", "Power BI", "Création de tableaux de bord et rapports Power BI."],
    ["Rocket", "Transformation digitale", "Accompagnement dans les projets de transformation digitale."],
  ]),
  ...S("STAFFING", [
    ["Link2", "Mise en relation", "Mise en relation entre entreprises et prestataires indépendants."],
    ["UserSearch", "Identification de profils", "Identification de profils adaptés aux besoins des clients."],
    ["Network", "Coordination des intervenants", "Coordination des intervenants."],
    ["Search", "Recherche de compétences", "Accompagnement dans la recherche de compétences."],
    ["ClipboardCheck", "Suivi des missions", "Suivi des missions et des collaborations."],
  ]),
  ...S("ONSITE", [
    ["HardHat", "Assistance sur site", "Assistance technique sur site."],
    ["ShieldCheck", "Support opérationnel", "Interventions et support opérationnel."],
    ["Workflow", "Coordination des prestations", "Coordination des prestations."],
    ["Building2", "Activités quotidiennes", "Accompagnement des activités quotidiennes des clients."],
    ["CalendarCheck", "Suivi des interventions", "Organisation et suivi des interventions."],
  ]),
  ...S("SUPPORT", [
    ["FileText", "Assistance administrative", "Assistance administrative."],
    ["KanbanSquare", "Coordination de projets", "Coordination de projets."],
    ["Compass", "Accompagnement organisationnel", "Accompagnement organisationnel."],
    ["ListChecks", "Gestion des activités", "Assistance dans la gestion des activités."],
    ["Lightbulb", "Conseil opérationnel", "Support et conseil opérationnel."],
  ]),
];

export const FALLBACK_PROJECTS = [
  { id: 1, title: "Site vitrine & e-commerce", description: "Conception d'un site responsive avec espace d'administration.", category: "DIGITAL" },
  { id: 2, title: "Tableau de bord Power BI", description: "Suivi des indicateurs clés et reporting automatisé.", category: "DIGITAL" },
  { id: 3, title: "Constitution d'équipe projet", description: "Identification et coordination de prestataires indépendants.", category: "STAFFING" },
  { id: 4, title: "Assistance technique sur site", description: "Interventions et support opérationnel chez le client.", category: "ONSITE" },
  { id: 5, title: "Coordination de projet", description: "Pilotage et suivi administratif d'une mission multi-intervenants.", category: "SUPPORT" },
];

export const SITE = {
  email: "testtech065@gmail.com", // à confirmer
  phone: "+33 7 65 51 00 82",
  address: "26 rue Amédée VII Comte Rouge, 06000 Nice",
  mapQuery: "26 rue Amédée VII Comte Rouge, 06000 Nice",
  social: { linkedin: "#", facebook: "#", instagram: "#" },
};
