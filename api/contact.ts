import type { IncomingMessage, ServerResponse } from 'node:http';
import { submitContact } from '../backend/dist/contact-service.js';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

export default async function handler(
  request: VercelRequest,
  response: ServerResponse,
): Promise<void> {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.statusCode = 405;
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.end(JSON.stringify({ error: 'Method not allowed.' }));
    return;
  }

  const result = await submitContact(request.body);
  response.statusCode = result.statusCode;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(result.body));
}
