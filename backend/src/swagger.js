const json = (schema) => ({ 'application/json': { schema } });
const ok = { description: 'Succès' };
const sec = [{ bearerAuth: [] }];
const idParam = [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }];
const crud = (tag, name) => ({
  [`/admin/${name}`]: {
    get: { tags: [tag], security: sec, summary: `Lister (${name})`, responses: { 200: ok } },
    ...(['services', 'projects'].includes(name) ? { post: { tags: [tag], security: sec, summary: `Créer (${name})`, requestBody: { content: json({ type: 'object' }) }, responses: { 201: ok } } } : {}),
  },
  ...(['services', 'projects'].includes(name)
    ? { [`/admin/${name}/{id}`]: { put: { tags: [tag], security: sec, parameters: idParam, summary: 'Modifier', responses: { 200: ok } }, delete: { tags: [tag], security: sec, parameters: idParam, summary: 'Supprimer', responses: { 204: ok } } } }
    : { [`/admin/${name}/{id}`]: { patch: { tags: [tag], security: sec, parameters: idParam, summary: 'Changer le statut', requestBody: { content: json({ type: 'object', properties: { status: { type: 'string', enum: ['NEW', 'IN_PROGRESS', 'DONE', 'REJECTED'] } } }) }, responses: { 200: ok } }, delete: { tags: [tag], security: sec, parameters: idParam, summary: 'Supprimer', responses: { 204: ok } } } }),
});

const person = { firstName: { type: 'string' }, lastName: { type: 'string' }, email: { type: 'string', format: 'email' }, phone: { type: 'string' }, company: { type: 'string' }, consent: { type: 'boolean' } };

export default {
  openapi: '3.0.3',
  info: { title: 'AB SERVICES+ API', version: '1.0.0', description: 'API REST du site AB SERVICES+ (services, projets, devis, contact, partenaires, administration).' },
  servers: [{ url: '/api' }],
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  paths: {
    '/health': { get: { tags: ['Public'], summary: 'État de l’API', responses: { 200: ok } } },
    '/services': { get: { tags: ['Public'], summary: 'Services publiés', parameters: [{ name: 'category', in: 'query', schema: { type: 'string', enum: ['DIGITAL', 'STAFFING', 'ONSITE', 'SUPPORT'] } }], responses: { 200: ok } } },
    '/projects': { get: { tags: ['Public'], summary: 'Projets publiés', responses: { 200: ok } } },
    '/quotes': { post: { tags: ['Public'], summary: 'Demande de devis', requestBody: { content: json({ type: 'object', required: ['firstName', 'lastName', 'email', 'subject', 'message', 'consent'], properties: { ...person, serviceId: { type: 'integer' }, category: { type: 'string' }, subject: { type: 'string' }, message: { type: 'string' } } }) }, responses: { 201: ok, 400: { description: 'Données invalides' } } } },
    '/contact': { post: { tags: ['Public'], summary: 'Message de contact', requestBody: { content: json({ type: 'object', required: ['firstName', 'lastName', 'email', 'subject', 'message', 'consent'], properties: { ...person, subject: { type: 'string' }, message: { type: 'string' } } }) }, responses: { 201: ok } } },
    '/applications': { post: { tags: ['Public'], summary: 'Candidature partenaire (multipart, CV optionnel)', requestBody: { content: { 'multipart/form-data': { schema: { type: 'object', properties: { ...person, skill: { type: 'string' }, experience: { type: 'integer' }, message: { type: 'string' }, cv: { type: 'string', format: 'binary' } } } } } }, responses: { 201: ok } } },
    '/newsletter': { post: { tags: ['Public'], summary: 'Inscription newsletter', responses: { 201: ok } } },
    '/auth/login': { post: { tags: ['Auth'], summary: 'Connexion administrateur', requestBody: { content: json({ type: 'object', properties: { email: { type: 'string' }, password: { type: 'string' } } }) }, responses: { 200: ok, 401: { description: 'Identifiants incorrects' } } } },
    '/auth/me': { get: { tags: ['Auth'], security: sec, summary: 'Profil connecté', responses: { 200: ok } } },
    '/auth/change-password': { post: { tags: ['Auth'], security: sec, summary: 'Changer le mot de passe', responses: { 200: ok } } },
    '/admin/stats': { get: { tags: ['Admin'], security: sec, summary: 'Statistiques', responses: { 200: ok } } },
    '/admin/upload': { post: { tags: ['Admin'], security: sec, summary: 'Téléverser une image', responses: { 201: ok } } },
    ...crud('Admin', 'services'), ...crud('Admin', 'projects'), ...crud('Admin', 'quotes'), ...crud('Admin', 'messages'), ...crud('Admin', 'applications'),
    '/admin/clients': { get: { tags: ['Admin'], security: sec, summary: 'Clients', responses: { 200: ok } } },
    '/admin/partners': { get: { tags: ['Admin'], security: sec, summary: 'Partenaires', responses: { 200: ok } } },
    '/admin/newsletter': { get: { tags: ['Admin'], security: sec, summary: 'Abonnés', responses: { 200: ok } } },
  },
};
