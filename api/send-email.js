import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing RESEND_API_KEY' });
  }

  const resend = new Resend(apiKey);
  const { customerEmail, productName, amount, address } = req.body;

  try {
    // 1. Send Alert to YOU (The Admin)
    await resend.emails.send({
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

    // 2. Send Receipt to the CUSTOMER
    // (Remember: On the free Resend tier, this will only send if customerEmail is your Resend login email)
    await resend.emails.send({
      from: 'Luxury Trends <onboarding@resend.dev>',
      to: [customerEmail],
      subject: 'Your Luxury Trends Receipt 🧾',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="font-family: serif; color: #C6A667; text-align: center;">LUXURY TRENDS</h1>
          <p style="text-align: center; font-size: 14px; color: #666;">Live Stylish, Feel Exclusive.</p>
          
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          
          <h2>Thank you for your order!</h2>
          <p>Hi there, we've received your order and we are getting it ready for delivery.</p>
          
          <div style="background-color: #FAF7F0; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Item:</strong> ${productName}</p>
            <p><strong>Total Paid:</strong> GHS ${amount}</p>
            <p><strong>Delivery Address:</strong> ${address}</p>
          </div>

          <p>If you have any questions about this order, simply reply to this email or message us on WhatsApp.</p>
          
          <br />
          <p>Best regards,</p>
          <p><strong>The Luxury Trends Team</strong></p>
        </div>
      `,
    });

    return res.status(200).json({ status: 'success' });
  } catch (error) {
    console.error("Resend Error:", error);
    return res.status(500).json({ error: error.message });
  }
}