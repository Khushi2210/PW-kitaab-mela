const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false }
});

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(503).json({ error: 'Database is not configured yet.' });
  }
  if (req.method === 'GET') {
    if (req.query?.stats === '1') {
      const { data, error } = await supabase.from('mela_submissions').select('form,payload');
      if (error) return res.status(500).json({ error: 'Could not load summary.' });
      const registrations = data.filter(row => row.form === 'register').length;
      const intake = data.filter(row => row.form === 'intake');
      const books = intake.reduce((sum, row) => sum + Number(row.payload?.Quantity || 0), 0);
      return res.status(200).json({ families: registrations, books, points: 0 });
    }
    if (!process.env.MELA_ADMIN_TOKEN || req.headers['x-admin-token'] !== process.env.MELA_ADMIN_TOKEN) {
      return res.status(401).json({ error: 'Admin access required.' });
    }
    const { data, error } = await supabase.from('mela_submissions').select('id,registration_id,form,payload,created_at').order('created_at', { ascending: false }).limit(100);
    if (error) return res.status(500).json({ error: 'Could not load submissions.' });
    return res.status(200).json({ records: data });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  const { action, data } = req.body || {};
  if (action !== 'save' || !data || !['register','intake','counsel','partner','feedback'].includes(data.form)) {
    return res.status(400).json({ error: 'Invalid submission.' });
  }
  const registrationId = data.form === 'register' ? `KTM-${Date.now().toString(36).toUpperCase()}` : data.id || data['Registration ID'];
  if (!registrationId) return res.status(400).json({ error: 'Registration ID required.' });
  const { error } = await supabase.from('mela_submissions').insert({ registration_id: registrationId, form: data.form, payload: data });
  if (error) return res.status(500).json({ error: 'Could not save submission.' });
  return res.status(201).json({ id: registrationId, points: 0 });
};
