interface ContactSubmission {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
}

interface ContactResult {
  statusCode: number;
  body: { error: string } | { message: string };
}

function isContactSubmission(value: unknown): value is ContactSubmission {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const { name, email, company, interest, message } = value as Record<string, unknown>;
  const fields = [name, email, company, interest, message];

  if (
    !fields.every((field) => typeof field === 'string' && field.trim().length > 0) ||
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof company !== 'string' ||
    typeof interest !== 'string' ||
    typeof message !== 'string'
  ) {
    return false;
  }

  return (
    name.length <= 120 &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    company.length <= 160 &&
    interest.length <= 120 &&
    message.length <= 5000
  );
}

export async function submitContact(body: unknown): Promise<ContactResult> {
  if (!isContactSubmission(body)) {
    return {
      statusCode: 400,
      body: { error: 'Please provide valid contact details and a message.' },
    };
  }

  const { name, email, company, interest, message } = body;
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    return {
      statusCode: 503,
      body: { error: 'Contact email is not configured.' },
    };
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
      return {
        statusCode: 502,
        body: { error: 'We could not send your message. Please try again later.' },
      };
    }

    return {
      statusCode: 202,
      body: { message: 'Your message has been sent.' },
    };
  } catch (error) {
    console.error('Failed to send contact email through Resend.', error);
    return {
      statusCode: 502,
      body: { error: 'We could not send your message. Please try again later.' },
    };
  }
}
