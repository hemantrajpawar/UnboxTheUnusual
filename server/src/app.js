import express from 'express';
import mongoose from 'mongoose';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import catalogueRoutes from './routes/catalogueRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
const dist = fileURLToPath(new URL('../../client/dist/', import.meta.url));
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use((req,res,next) => { res.setHeader('X-Content-Type-Options','nosniff'); res.setHeader('Referrer-Policy','strict-origin-when-cross-origin'); res.setHeader('X-Frame-Options','DENY'); next(); });
app.get('/api/health', (req,res) => { const ready = mongoose.connection.readyState === 1; res.status(ready ? 200 : 503).json({ ok: ready, database: ready ? 'connected' : 'disconnected' }); });
app.use('/api', catalogueRoutes, enquiryRoutes);
app.use('/api', (req,res) => res.status(404).json({ message: 'API route not found.' }));
if (existsSync(path.join(dist,'index.html'))) {
  app.use(express.static(dist));
  app.use((req,res,next) => {
    if (req.method === 'GET' && req.accepts('html') && !path.extname(req.path)) return res.sendFile(path.join(dist,'index.html'));
    next();
  });
}
app.use((req,res) => res.status(404).json({ message: 'Not found. In development open http://localhost:5173.' }));
app.use((error,req,res,next) => {
  if (res.headersSent) return next(error);
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON.' });
  if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Request too large.' });
  console.error('Request failed:', error.name);
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
});
export default app;
