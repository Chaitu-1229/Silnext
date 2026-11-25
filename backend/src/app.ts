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

app.post('/api/contact', async (request, response) => {
  const { name, email, company, interest, message } = request.body ?? {};
  const fields = [name, email, company, interest, message];

  if (
    !fields.every((field) => typeof field === 'string' && field.trim().length > 0) ||
    name.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    company.length > 160 ||
    interest.length > 120 ||
    message.length > 5000
  ) {
    response.status(400).json({ error: 'Please provide valid contact details and a message.' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    response.status(503).json({ error: 'Contact email is not configured.' });
    return;
  }

  const text = [
    `Name: ${name.trim()}`,
    `Company: ${company.trim()}`,
    `Work email: ${email.trim()}`,
    `Area of interest: ${interest.trim()}`,
    '',
    message.trim(),
  ].join('\n');

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email.trim(),
        subject: `SilNext enquiry: ${interest.trim()}`,
        text,
      }),
    });

    if (!emailResponse.ok) {
      console.error(`Resend rejected contact email with status ${emailResponse.status}.`);
      response.status(502).json({ error: 'We could not send your message. Please try again later.' });
      return;
    }

    response.status(202).json({ message: 'Your message has been sent.' });
  } catch (error) {
    console.error('Failed to send contact email through Resend.', error);
    response.status(502).json({ error: 'We could not send your message. Please try again later.' });
  }
});

export default app;