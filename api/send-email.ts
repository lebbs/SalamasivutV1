import { Resend } from 'resend';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { name, email, message, type } = JSON.parse(req.body);

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        const data = await resend.emails.send({
            from: 'onboarding@resend.dev', // Default testing domain. Change to your verified domain in production.
            to: 'delivered@resend.dev', // Default testing address. Change to your email in production.
            subject: `New Lead: ${name} (${type})`,
            html: `
        <h1>New Project Inquiry</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Type:</strong> ${type}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
        });

        return res.status(200).json(data);
    } catch (error: any) {
        console.error('Error sending email:', error);
        return res.status(500).json({ error: error.message });
    }
}
