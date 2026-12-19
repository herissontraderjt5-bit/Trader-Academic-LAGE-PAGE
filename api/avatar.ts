import fs from 'fs';
import path from 'path';

const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL || 'https://xtvlcdwlwsczrbiezuvz.supabase.co';
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable__5mZDiGNnMxoqVGMBKlXNQ_4pF4x2Z5';

export default async function handler(req: any, res: any) {
  const rawP = Array.isArray(req.query?.p) ? req.query.p[0] : req.query?.p;
  const slug = String(rawP || 'main')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]/g, '') || 'main';

  try {
    const resp = await fetch(
      `${SUPABASE_URL}/rest/v1/site_config?id=eq.${encodeURIComponent(slug)}&select=config`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );

    if (resp.ok) {
      const rows = (await resp.json()) as Array<{ config?: { photoUrl?: string } }>;
      const photoUrl = rows?.[0]?.config?.photoUrl;

      if (photoUrl && typeof photoUrl === 'string') {
        const dataMatch = photoUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
        if (dataMatch) {
          const mime = dataMatch[1];
          const buffer = Buffer.from(dataMatch[2], 'base64');
          res.setHeader('Content-Type', mime);
          res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
          return res.status(200).send(buffer);
        }

        if (/^https?:\/\//i.test(photoUrl)) {
          res.setHeader('Cache-Control', 'public, max-age=300');
          return res.redirect(302, photoUrl);
        }

        if (photoUrl.startsWith('/')) {
          const publicFile = path.join(process.cwd(), 'public', photoUrl.replace(/^\/+/, ''));
          if (fs.existsSync(publicFile)) {
            const ext = path.extname(publicFile).toLowerCase();
            const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png';
            res.setHeader('Content-Type', mime);
            res.setHeader('Cache-Control', 'public, max-age=300');
            return res.status(200).send(fs.readFileSync(publicFile));
          }
        }
      }
    }
  } catch { }

  // Fallback para /profile.png
  const fallback = path.join(process.cwd(), 'public', 'profile.png');
  if (fs.existsSync(fallback)) {
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.status(200).send(fs.readFileSync(fallback));
  }

  return res.redirect(302, '/profile.png');
}
