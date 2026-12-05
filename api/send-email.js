import { Resend } from 'resend';

export default async function handler(req, res) {
  console.log("--- New Email Request Received ---");

  if (req.method !== 'POST') {
    console.log("Method not POST:", req.method);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("CRITICAL ERROR: RESEND_API_KEY is missing from environment variables.");
    return res.status(500).json({ error: 'Server configuration error: Missing API Key' });
  }

  const resend = new Resend(apiKey);
  const { customerEmail, productName, amount, address } = req.body;

  console.log("Data received:", { customerEmail, productName, amount, address });

  try {
    console.log("Attempting to send email via Resend API...");
    const data = await resend.emails.send({
      from: 'Luxury Trends <onboarding@resend.dev>',
      to: ['sackeye31@gmail.com'], // Make sure this matches your Resend account email!
      subject: 'New Order Received! 🛍️',
      html: `
        <h2>New Order Alert</h2>
        <p><strong>Product:</strong> ${productName}</p>
        <p><strong>Amount:</strong> GHS ${amount}</p>
        <p><strong>Customer Email:</strong> ${customerEmail}</p>
        <p><strong>Delivery Address:</strong> ${address}</p>
      `,
    });

    console.log("Resend API Success:", data);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Resend API Error:", error);
    return res.status(500).json({ error: error.message });
  }
}