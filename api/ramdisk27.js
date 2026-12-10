export default function handler(req, res) {
  const raw = String(req.query.boot || '').replace(/[^A-Za-z0-9.,_-]/g, '');
  if (!raw) {
    res.status(400).send('Missing boot parameter');
    return;
  }
  const dotKey = raw.replace(/,/g, '.');
  const target = `https://github.com/yova2flash/yova-flash-ramdisks/releases/download/ramdisk27/${encodeURIComponent(dotKey)}.zip`;
  res.redirect(302, target);
}
