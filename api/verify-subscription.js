export const config = { runtime: 'nodejs' };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { reference, sellerId } = req.body;
  console.log("Received request to verify:", { reference, sellerId });

  try {
    // 1. Clean the keys to remove any hidden spaces or characters
    const paystackKey = (process.env.PAYSTACK_SECRET_KEY || '').trim();
    const supabaseUrl = (process.env.VITE_SUPABASE_URL || '').trim();
    const supabaseServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

    if (!paystackKey || !supabaseUrl || !supabaseServiceKey) {
      return res.status(500).json({ error: "Missing environment variables in Vercel" });
    }

    // 2. Verify with Paystack
    const paystackRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${paystackKey}` },
    });
    const paystackData = await paystackRes.json();
    
    if (paystackData.status !== true || paystackData.data.status !== 'success') {
      return res.status(400).json({ error: `Paystack: ${paystackData.message}` });
    }

    // 3. Calculate expiry date
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1);

    // 4. Update Supabase
    const cleanUrl = supabaseUrl.endsWith('/') ? supabaseUrl.slice(0, -1) : supabaseUrl;
    const updateRes = await fetch(`${cleanUrl}/rest/v1/sellers?id=eq.${sellerId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseServiceKey,
        'Authorization': `Bearer ${supabaseServiceKey}`,
      },
      body: JSON.stringify({
        subscription_status: 'active',
        subscription_expires_at: expiryDate.toISOString(),
      }),
    });

    if (!updateRes.ok) {
      const errorText = await updateRes.text();
      return res.status(500).json({ error: `Database error: ${errorText}` });
    }

    return res.status(200).json({ status: 'success' });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}