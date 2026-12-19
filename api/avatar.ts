import fs from 'fs';
import path from 'path';

const SUPABASE_URL = 'https://qxojtaqselrgitdmmora.supabase.co';
const SUPABASE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4b2p0YXFzZWxyZ2l0ZG1tb3JhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NDk2OTcsImV4cCI6MjEwODQyNTY5N30.uXue9bIJhkIbPqLXhqpIpf2W_rdKUT9v-sce4E310oo';

export default async function handler(req: any, res: any) {
  const rawP = Array.isArray(req.query?.p) ? req.query.p[0] : req.query?.p;
  const slug =
    String(rawP || 'main')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9_-]/g, '') || 'main';

  const rowId = `lage_page_${slug}`;

  try {
    const resp = await fetch(
      `${SUPABASE_URL}/rest/v1/app_settings?id=eq.${encodeURIComponent(rowId)}&select=weights`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );

    if (resp.ok) {
      const rows = (await resp.json()) as Array<{ weights?: { photoUrl?: string } }>;
      const photoUrl = rows?.[0]?.weights?.photoUrl;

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

  const fallback = path.join(process.cwd(), 'public', 'profile.png');
  if (fs.existsSync(fallback)) {
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.status(200).send(fs.readFileSync(fallback));
  }

  return res.redirect(302, '/profile.png');
}
