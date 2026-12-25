export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { lineUserId, text } = req.body || {};
  if (!lineUserId || !text) return res.status(400).json({ error: '缺少 lineUserId 或 text' });

  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) return res.status(500).json({ error: '未設定 LINE_CHANNEL_ACCESS_TOKEN' });

  try {
    const r = await fetch('https://api.line.me/v2/bot/message/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        to: lineUserId,
        messages: [{ type: 'text', text }]
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(500).json({ error: 'LINE Push 失敗', detail: data });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
