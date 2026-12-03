require('dotenv').config();
const crypto = require('node:crypto');
const express = require('express');
const session = require('express-session');
const path = require('node:path');
const { getMetrics } = require('./monitor');
const auth = require('./auth');
const apiRoutes = require('./routes');

const app = express();
const rootPath = path.join(__dirname, '..');
const isProduction = process.env.NODE_ENV === 'production';
const sessionSecret = process.env.SESSION_SECRET;

if (isProduction && (!sessionSecret || sessionSecret.length < 32)) {
  throw new Error('Set SESSION_SECRET to a random value of at least 32 characters in production.');
}
if (!sessionSecret) {
  console.warn('SESSION_SECRET is not set; using a temporary local-development secret.');
}

app.disable('x-powered-by');
if (isProduction) app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));
app.use(session({
  name: 'cloudsentinel.sid',
  secret: sessionSecret || crypto.randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

app.use('/auth', auth.router);
app.use('/api', apiRoutes);

app.get('/', (_req, res) => res.sendFile(path.join(rootPath, 'index.html')));
app.get('/index.html', (_req, res) => res.sendFile(path.join(rootPath, 'index.html')));
app.get('/app.js', (_req, res) => res.sendFile(path.join(rootPath, 'app.js')));
app.get('/styles.css', (_req, res) => res.sendFile(path.join(rootPath, 'styles.css')));

app.use('/starter', express.static(path.join(rootPath, 'frontend')));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'cloudsentinel' }));
app.get('/api/metrics', (_req, res) => res.json(getMetrics()));
app.get('/api/servers', (_req, res) => res.json([
  { name: 'Production-01', status: 'online' },
  { name: 'Database-01', status: 'online' },
  { name: 'Backup-01', status: 'offline' }
]));

app.use((error, req, res, _next) => {
  console.error('Unhandled request error:', error);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'internal_error', message: 'The request could not be completed.' });
  }
  res.status(500).send('The request could not be completed.');
});

const port = process.env.PORT || 3000;
const host = isProduction ? (process.env.HOST || '0.0.0.0') : '127.0.0.1';
app.listen(port, host, () => console.log(`CloudSentinel running at http://localhost:${port}`));
