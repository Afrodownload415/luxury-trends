export const config = { runtime: 'nodejs' };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { reference, sellerId } = req.body;

  try {
    // 1. Verify with Paystack
    const paystackRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    });
    const paystackData = await paystackRes.json();

    if (paystackData.status !== true || paystackData.data.status !== 'success') {
      return res.status(400).json({ error: 'Payment not successful' });
    }

    // 2. Calculate expiry date (1 month from now)
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1);

    // 3. Update Supabase using the admin Service Role key
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
      return res.status(500).json({ error: 'Missing Supabase configuration on server' });
    }

    const updateRes = await fetch(`${supabaseUrl}/rest/v1/sellers?id=eq.${sellerId}`, {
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
      console.log("Supabase update failed:", errorText);
      return res.status(500).json({ error: 'Failed to update database' });
    }

    return res.status(200).json({ status: 'success' });

  } catch (error) {
    console.log("CRITICAL ERROR:", error.message);
    return res.status(500).json({ error: error.message });
  }
}