import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { validateContactForm } from './src/js/utils/validators.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// In-memory store for Phase 1 public contact inquiries prior to Phase 2 MongoDB setup
const contactInquiries: Array<{
  id: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  createdAt: string;
}> = [];

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Basic security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'slotsure',
      phase: 1,
      timezone: 'Asia/Kolkata',
      currency: 'INR',
    });
  });

  app.post('/api/public/contact', (req, res) => {
    const body = req.body ?? {};
    const validation = validateContactForm(body);
    if (!validation.valid) {
      return res.status(400).json({
        error: 'Validation failed. Please review the highlighted fields.',
        errors: validation.errors,
      });
    }

    const inquiry = {
      id: `INQ-${Date.now()}`,
      fullName: String(body.fullName).trim(),
      email: String(body.email).trim().toLowerCase(),
      phone: String(body.phone).trim(),
      category: String(body.category).trim(),
      message: String(body.message).trim(),
      createdAt: new Date().toISOString(),
    };

    contactInquiries.push(inquiry);
    if (contactInquiries.length > 100) {
      contactInquiries.shift();
    }

    return res.status(201).json({
      id: inquiry.id,
      message: `Thanks ${inquiry.fullName}, your inquiry (${inquiry.id}) has been logged. Our team will reach out within 1 business day.`,
    });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SlotSure server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SlotSure server:', err);
  process.exit(1);
});
