// Runs on Cloudflare. It hands out the website, and puts feedback into the private inbox (a D1 database, bound as FEEDBACK).
// Only the note, the choice and the page are kept: no name, no address, no device. Nothing here can read the notes back out.
export const DAILY = 500; // a flood can't fill the inbox
const KINDS = ['stuck', 'mistake', 'idea', 'liked'], MOST = 2000;
const say = (status) => new Response(JSON.stringify({ ok: status === 200 }), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...(status === 405 ? { Allow: 'POST' } : {}) } });

async function keep(request, env) {
  if (request.method !== 'POST') return say(405);
  // Asking for JSON also keeps other websites out: a browser won't let them send it here.
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return say(400);
  let data;
  try {
    if (Number(request.headers.get('Content-Length')) > 30000) return say(400);
    const text = await request.text();
    if (text.length > 15000) return say(400);
    data = JSON.parse(text);
  } catch { return say(400); }
  if (data?.website) return say(200); // the hidden box: only robots fill it
  const note = typeof data?.note === 'string' ? data.note.trim() : '', page = typeof data?.page === 'string' ? data.page.slice(0, 200) : '';
  if (!note || note.length > MOST || !KINDS.includes(data.kind)) return say(400);
  try {
    const done = await env.FEEDBACK.batch([
      env.FEEDBACK.prepare("CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY, sent_at TEXT NOT NULL DEFAULT (datetime('now')), kind TEXT NOT NULL, page TEXT NOT NULL, note TEXT NOT NULL)"),
      env.FEEDBACK.prepare('CREATE INDEX IF NOT EXISTS feedback_sent ON feedback (sent_at)'),
      env.FEEDBACK.prepare("INSERT INTO feedback (kind, page, note) SELECT ?, ?, ? WHERE (SELECT count(*) FROM feedback WHERE sent_at >= date('now')) < ?").bind(data.kind, page, note, DAILY),
    ]);
    return say(done[2].meta.changes ? 200 : 503);
  } catch { return say(503); }
}

export default {
  fetch: (request, env) => (new URL(request.url).pathname === '/api/feedback' ? keep(request, env) : env.ASSETS.fetch(request)),
};
