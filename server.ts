import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  EmailDeliveryError,
  EmailNotConfiguredError,
  sendInquiryEmail,
  validateInquiryPayload,
} from './server/inquiryMailer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const validation = validateInquiryPayload(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        error: 'Please complete all required fields correctly.',
        errors: validation.errors,
      });
      return;
    }

    try {
      const result = await sendInquiryEmail(validation.data);
      res.status(200).json({
        ok: true,
        id: result.id,
        recipient: result.recipient,
      });
    } catch (err) {
      if (err instanceof EmailNotConfiguredError) {
        res.status(503).json({ ok: false, error: err.message });
        return;
      }
      if (err instanceof EmailDeliveryError) {
        res.status(502).json({ ok: false, error: err.message });
        return;
      }
      console.error('Unexpected /api/contact error:', err);
      res.status(500).json({
        ok: false,
        error: 'Unexpected error while sending your inquiry.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
