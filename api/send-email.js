export const config = {
  runtime: 'nodejs'
};

import { Resend } from 'resend';

export default async function handler(req, res) {
  console.log("-----------------------------------------");
  console.log("API HIT: /api/send-email triggered!");

  if (req.method !== 'POST') {
    console.log("ERROR: Method is not POST. It is:", req.method);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  
  if (!apiKey) {
    console.log("ERROR: RESEND_API_KEY is completely missing from Vercel Environment Variables.");
    return res.status(500).json({ error: 'Missing RESEND_API_KEY' });
  }

  console.log("API Key found. Attempting to send email...");

  const resend = new Resend(apiKey);
  const { customerEmail, productName, amount, address } = req.body;

  try {
    const data = await resend.emails.send({
      from: 'Luxury Trends <onboarding@resend.dev>',
      to: ['sackeye31@gmail.com'], // Must be your Resend login email
      subject: 'New Order Received! 🛍️',
      html: `
        <h2>New Order Alert</h2>
        <p><strong>Product:</strong> ${productName}</p>
        <p><strong>Amount:</strong> GHS ${amount}</p>
        <p><strong>Customer Email:</strong> ${customerEmail}</p>
        <p><strong>Delivery Address:</strong> ${address}</p>
      `,
    });

    console.log("SUCCESS! Resend accepted the email.");
    return res.status(200).json(data);

  } catch (error) {
    console.log("RESEND ERROR:", error.message);
    return res.status(500).json({ error: error.message });
  }
}