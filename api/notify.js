export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }
  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const text = [
      '🔔 YOVA FLASH Report',
      `Module: ${payload.module || payload.action || 'N/A'}`,
      `Status: ${payload.status || payload.action || 'N/A'}`,
      `Model: ${payload.model || payload.productType || 'N/A'}`,
      `ECID: ${payload.ecid || 'N/A'} | SN: ${payload.serial || 'N/A'}`,
      payload.error ? `Error: ${payload.error}` : null
    ].filter(Boolean).join('\n');

    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChat = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChat) {
      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: tgChat, text })
      });
    }

    const discordUrl = process.env.DISCORD_WEBHOOK_URL;
    if (discordUrl) {
      await fetch(discordUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text })
      });
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(200).json({ ok: true, note: err.message });
  }
}
