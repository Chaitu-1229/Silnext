import cors from 'cors';
import express from 'express';
import type { HealthResponse } from '@silnext/shared';

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_request, response) => {
  const payload: HealthResponse = {
    status: 'ok',
    service: 'silnext-api',
    timestamp: new Date().toISOString(),
  };

  response.json(payload);
});

export default app;