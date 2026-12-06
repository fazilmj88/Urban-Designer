import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import crypto from 'crypto';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TARGET_EMAIL = process.env.CONTACT_TO_EMAIL || 'urbandesignersben@gmail.com';
const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_SERVICES = new Set([
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Interface Design',
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const contactRateStore = new Map<string, number[]>();

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Periodic cleanup to prevent unbounded map growth
  if (contactRateStore.size > 500) {
    for (const [key, stamps] of contactRateStore.entries()) {
      const active = stamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        contactRateStore.delete(key);
      } else {
        contactRateStore.set(key, active);
      }
    }
  }

  const timestamps = (contactRateStore.get(clientIp) || []).filter((ts) => ts > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    contactRateStore.set(clientIp, timestamps);
    return true;
  }

  timestamps.push(now);
  contactRateStore.set(clientIp, timestamps);
  return false;
}

function sanitizePlainText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 160 || email.includes('..') || /[<>()[\]\\,;:\s"]/.test(email)) {
    return false;
  }
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(
    email
  );
}

async function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline browser security headers (preserve iframe embedding in AI Studio preview)
  app.use((_req: Request, res: Response, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'urban-designers-studio' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    if (!req.is('application/json')) {
      res.status(415).json({ error: 'Requests must use application/json.' });
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many inquiries sent from this connection. Please wait a few minutes or message us directly on WhatsApp.',
      });
      return;
    }

    // Silent honeypot check against automated form spam bots
    const honeypot = sanitizePlainText(req.body?.website, 80);
    if (honeypot.length > 0) {
      res.status(400).json({ error: 'Unable to process submission.' });
      return;
    }

    const name = sanitizePlainText(req.body?.name, 120);
    const email = sanitizePlainText(req.body?.email, 160);
    const phone = sanitizePlainText(req.body?.phone, 32).replace(/[^0-9+\-\s()]/g, '');
    const company = sanitizePlainText(req.body?.company, 120);
    const rawService = sanitizePlainText(req.body?.service, 80);
    const service = ALLOWED_SERVICES.has(rawService) ? rawService : 'Web Development';
    const message = sanitizePlainText(req.body?.message, 2500);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (message.length < 10) {
      res.status(400).json({ error: 'Please tell us briefly about your project (at least 10 characters).' });
      return;
    }

    const referenceId = `UD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    let deliveryMode: 'smtp' | 'relay' | 'recorded' = 'recorded';

    // 1. Direct SMTP delivery when configured via environment secrets
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT) || 587;

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"URBAN DESIGNERS Portfolio" <${smtpUser}>`,
          to: TARGET_EMAIL,
          replyTo: email,
          subject: `[${referenceId}] New ${service} Inquiry from ${name}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || 'Not provided'}`,
            `Company: ${company || 'Not provided'}`,
            `Service: ${service}`,
            '',
            'Project Brief:',
            message,
          ].join('\n'),
          html: `
            <div style="font-family: sans-serif; color: #0B1221; max-width: 600px;">
              <h2 style="color: #0038FF; margin-bottom: 8px;">New Project Inquiry — ${escapeHtml(referenceId)}</h2>
              <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p style="margin: 4px 0;"><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
              <p style="margin: 4px 0;"><strong>Company:</strong> ${escapeHtml(company || 'Not provided')}</p>
              <p style="margin: 4px 0;"><strong>Service:</strong> ${escapeHtml(service)}</p>
              <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        });

        deliveryMode = 'smtp';
      } catch (err) {
        console.error('SMTP dispatch failed, falling back cleanly:', err instanceof Error ? err.message : 'Unknown error');
      }
    }

    // 2. FormSubmit relay attempt if SMTP is not configured
    if (deliveryMode === 'recorded') {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4500);
        const relayResponse = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(TARGET_EMAIL)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `[URBAN DESIGNERS] ${service} Inquiry from ${name} (${referenceId})`,
            _replyto: email,
            _template: 'table',
            reference: referenceId,
            name,
            email,
            phone: phone || 'Not provided',
            company: company || 'Not provided',
            service,
            message,
          }),
          signal: controller.signal,
        });
        clearTimeout(timeout);

        if (relayResponse.ok) {
          deliveryMode = 'relay';
        }
      } catch {
        // Fallback cleanly to recorded mode so the visitor never encounters a dead end
        deliveryMode = 'recorded';
      }
    }

    res.status(200).json({
      ok: true,
      referenceId,
      deliveryMode,
    });
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, { dotfiles: 'ignore' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`URBAN DESIGNERS server running at http://0.0.0.0:${PORT}`);
  });
}

createApp();