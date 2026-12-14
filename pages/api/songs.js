// Server-side phish.net call, so the API key never reaches the browser or this
// public repo. Set PHISH_NET_API_KEY in the host's environment settings.
// phish.net's rules (2026-11-03): key in the X-API-KEY header, never in the URL,
// and a User-Agent that names the app and a contact address.
const PN_USER_AGENT = 'PhantasyPhishball/1.0 (+https://github.com/mgolia6/Phantasy-Phishball; phreezer.support@mpgink.com)'

export default async function handler(req, res) {
  const key = process.env.PHISH_NET_API_KEY
  if (!key) return res.status(500).json({ error: 'PHISH_NET_API_KEY is not set' })
  try {
    const r = await fetch('https://api.phish.net/v5/songs.json', {
      headers: { 'X-API-KEY': key, 'User-Agent': PN_USER_AGENT },
    })
    if (!r.ok) return res.status(502).json({ error: `phish.net answered ${r.status}` })
    const data = await r.json()
    const songs = (data.data || []).map((s) => s.song || s.title).filter(Boolean).sort()
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate')
    return res.status(200).json({ songs })
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach phish.net' })
  }
}
