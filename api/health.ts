import type { HealthResponse } from '@silnext/shared';
import type { IncomingMessage, ServerResponse } from 'node:http';

export default function handler(
  _request: IncomingMessage,
  response: ServerResponse,
): void {
  const payload: HealthResponse = {
    status: 'ok',
    service: 'silnext-api',
    timestamp: new Date().toISOString(),
  };

  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.statusCode = 200;
  response.end(JSON.stringify(payload));
}
