export default function handler(req, res) {
  const raw = String(req.query.boot || '').replace(/[^A-Za-z0-9.,_-]/g, '');
  if (!raw) {
    res.status(400).send('Missing boot parameter');
    return;
  }
  const aliases = {
    'iPhone11,4-8020': 'iPhone11,6-8020',
    'iPad12,2-8030': 'iPad12,1-8030',
    'iPad12,2-8030_B': 'iPad12,1-8030_B'
  };
  const key = aliases[raw] || raw;
  const target = `https://github.com/yova2flash/yova-flash-ramdisks/releases/download/ramdisk/${encodeURIComponent(key)}.zip`;
  res.redirect(302, target);
}
