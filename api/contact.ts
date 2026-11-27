import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  EmailDeliveryError,
  EmailNotConfiguredError,
  sendInquiryEmail,
  validateInquiryPayload,
} from '../server/inquiryMailer.ts';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status?: (code: number) => VercelResponse;
  json?: (payload: unknown) => void;
}

function sendJson(res: VercelResponse, statusCode: number, payload: unknown) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const nextRes = res.status(statusCode);
    if (typeof nextRes.json === 'function') {
      nextRes.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body);
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > 32 * 1024) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  let parsedBody: unknown;
  try {
    parsedBody = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { ok: false, error: 'Request payload too large.' });
      return;
    }
    sendJson(res, 400, { ok: false, error: 'Invalid JSON request body.' });
    return;
  }

  const validation = validateInquiryPayload(parsedBody);
  if (!validation.valid || !validation.data) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please complete all required fields correctly.',
      errors: validation.errors,
    });
    return;
  }

  try {
    const result = await sendInquiryEmail(validation.data);
    sendJson(res, 200, {
      ok: true,
      id: result.id,
      recipient: result.recipient,
    });
  } catch (err) {
    if (err instanceof EmailNotConfiguredError) {
      sendJson(res, 503, { ok: false, error: err.message });
      return;
    }
    if (err instanceof EmailDeliveryError) {
      sendJson(res, 502, { ok: false, error: err.message });
      return;
    }
    console.error('Unexpected contact API error:', err);
    sendJson(res, 500, {
      ok: false,
      error: 'Unexpected error while sending your inquiry.',
    });
  }
}
