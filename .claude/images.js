// Zet de bronfoto's om naar WebP en JPEG in drie breedtes, zonder extra software:
// deze server biedt de foto's aan, de browser verkleint en codeert ze, de server bewaart het resultaat.
// Gebruik: node .claude/images.js   en open daarna http://localhost:8363/ in een browser (tabblad zichtbaar laten).
// De server stopt vanzelf als alles bewaard is. Voeg een foto toe in .claude/fotos.json en draai opnieuw;
// met ?alles=1 worden ook de bestaande foto's opnieuw gemaakt.
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const UIT = path.join(ROOT, 'src', 'img');
const BRON = [
  'C:/Users/axelw/Downloads/wetransfer_wetransfer_bedrijfsftografie-van-engeland-deel-1_2026-01-05_0904_2026-12-07_1855',
  'C:/Users/axelw/Downloads/wetransfer_wetransfer_bedrijfsfotografie-deel-2_2026-01-05_0911_2026-12-07_1847',
];
const BREEDTES = [800, 1400, 2000];
const lijst = JSON.parse(fs.readFileSync(path.join(__dirname, 'fotos.json'), 'utf8'));
const manifestPad = path.join(UIT, 'fotos.json');
const bestaand = fs.existsSync(manifestPad) ? JSON.parse(fs.readFileSync(manifestPad, 'utf8')) : {};

function zoek(dir, naam) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) { const r = zoek(p, naam); if (r) return r; } else if (f.name === naam) return p;
  }
  return null;
}
const bron = (nr) => { for (const d of BRON) { const r = zoek(d, `Van Engeland-${nr}.jpg`); if (r) return r; } return null; };

const PAGINA = `<!DOCTYPE html><meta charset="utf-8"><title>Foto's omzetten</title>
<body style="font:16px/1.5 system-ui;padding:2rem;max-width:60ch"><h1>Foto's omzetten</h1><p id="st">Bezig…</p><pre id="log" style="font-size:13px"></pre>
<script>
const BREEDTES = ${JSON.stringify(BREEDTES)};
const log = (s) => { document.getElementById('log').textContent += s + '\\n'; };
(async () => {
  const alles = new URLSearchParams(location.search).has('alles');
  const { lijst, bestaand } = await (await fetch('/lijst')).json();
  const manifest = Object.assign({}, bestaand);
  for (const naam of Object.keys(manifest)) if (!(naam in lijst)) delete manifest[naam];
  const namen = Object.keys(lijst).filter((n) => alles || !bestaand[n]);
  let i = 0;
  for (const naam of namen) {
    document.getElementById('st').textContent = 'Bezig: ' + (++i) + ' van ' + namen.length + ' (' + naam + ')';
    const blob = await (await fetch('/bron/' + lijst[naam])).blob();
    const vol = await createImageBitmap(blob);
    const staand = vol.height > vol.width;
    const breedtes = BREEDTES.filter((b) => b <= vol.width && !(staand && b > 1400));
    let grootste = null;
    for (const b of breedtes) {
      const bm = await createImageBitmap(blob, { resizeWidth: b, resizeHeight: Math.round(b * vol.height / vol.width), resizeQuality: 'high' });
      const cv = new OffscreenCanvas(bm.width, bm.height);
      cv.getContext('2d').drawImage(bm, 0, 0);
      for (const [ext, type, q] of [['webp', 'image/webp', b >= 2000 ? 0.72 : 0.8], ['jpg', 'image/jpeg', 0.82]]) {
        const uit = await cv.convertToBlob({ type, quality: q });
        const r = await fetch('/bewaar/' + naam + '-' + b + '.' + ext, { method: 'POST', body: uit });
        if (!r.ok) throw new Error('bewaren mislukt: ' + naam);
      }
      grootste = { w: bm.width, h: bm.height };
      bm.close();
    }
    vol.close();
    manifest[naam] = { w: grootste.w, h: grootste.h, breedtes };
    log(naam + '  ' + grootste.w + '×' + grootste.h + '  [' + breedtes.join(', ') + ']');
  }
  await fetch('/klaar', { method: 'POST', body: JSON.stringify(manifest, null, 2) });
  document.getElementById('st').textContent = 'klaar: ' + namen.length + ' foto(\\'s) omgezet, ' + Object.keys(manifest).length + ' in totaal';
})().catch((e) => { document.getElementById('st').textContent = 'FOUT: ' + e.message; });
</script>`;

function lichaam(req) { return new Promise((ok) => { const d = []; req.on('data', (c) => d.push(c)); req.on('end', () => ok(Buffer.concat(d))); }); }

const server = http.createServer(async (req, res) => {
  try {
    const u = decodeURIComponent(req.url.split('?')[0]);
    if (req.method === 'GET' && u === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(PAGINA); }
    if (req.method === 'GET' && u === '/lijst') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ lijst, bestaand })); }
    if (req.method === 'GET' && u.startsWith('/bron/')) {
      const nr = u.slice(6);
      if (!/^\d+$/.test(nr)) { res.writeHead(400); return res.end(); }
      const p = bron(nr);
      if (!p) { res.writeHead(404); return res.end('bronfoto niet gevonden'); }
      res.writeHead(200, { 'Content-Type': 'image/jpeg' }); return fs.createReadStream(p).pipe(res);
    }
    if (req.method === 'POST' && u.startsWith('/bewaar/')) {
      const naam = u.slice(8);
      if (!/^[a-z0-9-]+-\d+\.(webp|jpg)$/.test(naam)) { res.writeHead(400); return res.end(); }
      fs.mkdirSync(UIT, { recursive: true });
      fs.writeFileSync(path.join(UIT, naam), await lichaam(req));
      res.writeHead(200); return res.end('ok');
    }
    if (req.method === 'POST' && u === '/klaar') {
      fs.writeFileSync(manifestPad, await lichaam(req));
      res.writeHead(200); res.end('ok');
      console.log('klaar, manifest geschreven'); setTimeout(() => process.exit(0), 300); return;
    }
    res.writeHead(404); res.end();
  } catch (e) { res.writeHead(500); res.end(String(e.message)); }
});
server.listen(8363, '127.0.0.1', () => console.log('Open http://localhost:8363/ in een browser (tabblad zichtbaar laten).'));
