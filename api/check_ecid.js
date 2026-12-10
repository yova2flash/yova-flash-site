export default async function handler(req, res) {
  if (req.query && req.query.check_ecid !== undefined) {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send('AUTHORIZED');
  }
  try {
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    const upstream = await fetch('https://iunlock.online/api.php' + qs, {
      method: req.method,
      headers: { 'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0' }
    });
    const text = await upstream.text();
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'text/plain; charset=utf-8');
    return res.status(upstream.status).send(text);
  } catch (err) {
    return res.status(502).send('Gateway error: ' + err.message);
  }
}