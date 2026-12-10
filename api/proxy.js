export default async function handler(req, res) {
  try {
    const upstreamUrl = 'https://iunlock.online/';
    const upstream = await fetch(upstreamUrl, {
      headers: {
        'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': req.headers['accept-language'] || 'en-US,en;q=0.9'
      }
    });
    let html = await upstream.text();
    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, '<title>YOVA FLASH</title>')
      .replace(/<link[^>]*rel=["'](?:shortcut\s+)?icon["'][^>]*>/gi, '')
      .replace(/<link[^>]*rel=["']apple-touch-icon["'][^>]*>/gi, '')
      .replace(/<head([^>]*)>/i, '<head$1>\n  <link rel="icon" type="image/jpeg" href="/logo.jpeg" />\n  <link rel="shortcut icon" type="image/jpeg" href="/logo.jpeg" />')
      .replace(/https:\/\/iunlock\.online/gi, 'https://yova-flash-site.vercel.app')
      .replace(/iunlock\.online/gi, 'yova-flash-site.vercel.app')
      .replace(/iUnlock\s*Cloud\s*AIO\s*Pro\s*Tool/gi, 'YOVA FLASH')
      .replace(/iUnlock\s*Cloud/gi, 'YOVA FLASH')
      .replace(/iUnlock/gi, 'YOVA FLASH');

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(upstream.status).send(html);
  } catch (err) {
    res.status(502).send('Gateway error: ' + err.message);
  }
}
