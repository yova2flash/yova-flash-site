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

    const customTheme = `
<style id="yova-flash-theme">
  button, .btn, [role="button"], input[type="submit"], a[class*="btn"] {
    background-image: linear-gradient(135deg, #f97316, #ea580c) !important;
    background-color: #ea580c !important;
    border-color: #c2410c !important;
    color: #ffffff !important;
  }
  button:hover, .btn:hover, [role="button"]:hover, input[type="submit"]:hover {
    background-image: linear-gradient(135deg, #ea580c, #c2410c) !important;
    background-color: #c2410c !important;
  }
  .yova-site-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    border-radius: 9999px;
    background: #fff7ed;
    border: 1px solid #fdba74;
    color: #9a3412;
    font-weight: 800;
    font-size: 13px;
    position: fixed;
    top: 12px;
    left: 12px;
    z-index: 99999;
    box-shadow: 0 2px 8px rgba(234, 88, 12, 0.18);
  }
  .yova-site-badge img {
    width: 24px;
    height: 24px;
    border-radius: 9999px;
    object-fit: cover;
    border: 1.5px solid #f97316;
  }
</style>`;

    const badge = `<div class="yova-site-badge"><img src="/logo.jpeg" alt="YOVA FLASH" /><span>YOVA FLASH</span></div>`;

    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, '<title>YOVA FLASH</title>')
      .replace(/<link[^>]*rel=["'](?:shortcut\s+)?icon["'][^>]*>/gi, '')
      .replace(/<link[^>]*rel=["']apple-touch-icon["'][^>]*>/gi, '')
      .replace(/<head([^>]*)>/i, `<head$1>\n  <link rel="icon" type="image/jpeg" href="/logo.jpeg" />\n  <link rel="shortcut icon" type="image/jpeg" href="/logo.jpeg" />\n${customTheme}`)
      .replace(/<body([^>]*)>/i, `<body$1>\n${badge}`)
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
