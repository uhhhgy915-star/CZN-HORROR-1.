/* Presence server: นับผู้เล่นที่ยังเปิดเกมอยู่ (ไม่มี dependency)
   รันบน Render แบบ Web Service:
   Build Command: (เว้นว่าง)   Start Command: node presence-server.js
   แล้วนำ URL ที่ได้ไปใส่ใน PRESENCE_URL ใน index.html */
const http = require('http');
const TTL = 45000; // ถ้าไม่มี ping เกิน 45 วินาที ถือว่าออกจากเกมแล้ว
const seen = new Map();

function count() {
  const now = Date.now();
  for (const [id, t] of seen) if (now - t > TTL) seen.delete(id);
  return seen.size;
}

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/ping' && req.method === 'POST') {
    const id = (url.searchParams.get('id') || '').slice(0, 64);
    if (id) seen.set(id, Date.now());
    res.writeHead(204); return res.end();
  }
  if (url.pathname === '/count') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ count: count() }));
  }
  res.writeHead(404); res.end();
}).listen(process.env.PORT || 3000);
