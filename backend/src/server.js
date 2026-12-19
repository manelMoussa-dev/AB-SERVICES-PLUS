import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { env, prisma, uploadDir } from './lib/core.js';
import { notFound, errorHandler } from './middleware/index.js';
import publicRoutes from './routes/public.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import spec from './swagger.js';

const app = express();
app.set('trust proxy', 1); // Render / reverse proxy : IP réelle pour le rate-limit

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
const origins = env.frontend.split(',').map((s) => s.trim());
app.use(cors({ origin: origins, credentials: true }));
app.use(express.json({ limit: '100kb' }));
if (!env.isProd) app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec));
app.use('/uploads', express.static(uploadDir));

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', publicRoutes);

app.use(notFound);
app.use(errorHandler);

const server = app.listen(env.port, () => {
  console.log(`API AB SERVICES+ → http://localhost:${env.port}/api  (docs: /api/docs)`);
});

const stop = async () => { server.close(); await prisma.$disconnect(); process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
