import { Resend } from 'resend';

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'Missing RESEND_API_KEY' });
    }

    const resend = new Resend(apiKey);
    const { customerEmail, productName, amount, address } = req.body;

    const data = await resend.emails.send({
      from: 'Luxury Trends <onboarding@resend.dev>',
      to: ['sackeye31@gmail.com'],
      subject: 'New Order Received! 🛍️',
      html: `
        <h2>New Order Alert</h2>
        <p><strong>Product:</strong> ${productName}</p>
        <p><strong>Amount:</strong> GHS ${amount}</p>
        <p><strong>Customer Email:</strong> ${customerEmail}</p>
        <p><strong>Delivery Address:</strong> ${address}</p>
      `,
    });

    return res.status(200).json(data);
  } catch (error) {
    console.error("Resend Error:", error);
    return res.status(500).json({ error: error.message });
  }
}