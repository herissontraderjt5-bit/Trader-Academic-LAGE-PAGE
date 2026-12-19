import fs from 'fs';
import path from 'path';

const SUPABASE_URL = 'https://qxojtaqselrgitdmmora.supabase.co';
const SUPABASE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4b2p0YXFzZWxyZ2l0ZG1tb3JhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NDk2OTcsImV4cCI6MjEwODQyNTY5N30.uXue9bIJhkIbPqLXhqpIpf2W_rdKUT9v-sce4E310oo';

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getBaseHtml(): string {
  const candidates = [
    path.join(process.cwd(), 'dist', '_app.html'),
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(process.cwd(), 'index.html'),
  ];
  for (const file of candidates) {
    try {
      if (fs.existsSync(file)) {
        return fs.readFileSync(file, 'utf8');
      }
    } catch { }
  }
  return `<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8" /><title>TRADER CONSISTENTE</title></head><body><div id="root"></div></body></html>`;
}

export default async function handler(req: any, res: any) {
  const rawP = Array.isArray(req.query?.p) ? req.query.p[0] : req.query?.p;
  let rawSlug = rawP ? String(rawP) : '';
  if (!rawSlug && req.url) {
    const pathname = String(req.url).split('?')[0].replace(/^\/+|\/+$/g, '');
    if (pathname && pathname !== 'index.html' && !pathname.startsWith('api/') && !pathname.includes('.')) {
      rawSlug = pathname;
    }
  }
  const slug =
    rawSlug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9_-]/g, '') || 'main';

  const rowId = `lage_page_${slug}`;
  const proto = String(req.headers['x-forwarded-proto'] || 'https');
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'trader-academic-lage-page.vercel.app');
  const origin = `${proto}://${host}`;

  let title = 'TRADER CONSISTENTE | Mercado Financeiro & Consistência';
  let description =
    'TRADER CONSISTENTE: Operações profissionais, análise técnica, gestão de risco e comunidade oficial.';
  let imageUrl = `${origin}/favicon.png`;
  let updatedTag = '';

  try {
    const resp = await fetch(
      `${SUPABASE_URL}/rest/v1/app_settings?id=eq.${encodeURIComponent(rowId)}&select=weights,updated_at`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );

    if (resp.ok) {
      const rows = (await resp.json()) as Array<{
        weights?: { brandName?: string; brandSubtitle?: string; photoUrl?: string };
        updated_at?: string;
      }>;
      const row = rows?.[0];
      const cfg = row?.weights;
      if (cfg) {
        if (cfg.brandName && cfg.brandName.trim()) {
          title = `${cfg.brandName.trim()} | Mercado Financeiro`;
        }
        if (cfg.brandSubtitle && cfg.brandSubtitle.trim()) {
          description = cfg.brandSubtitle.trim();
        }
        updatedTag = row?.updated_at ? `&v=${encodeURIComponent(row.updated_at)}` : '';
        if (cfg.photoUrl && cfg.photoUrl.trim()) {
          if (/^https?:\/\//i.test(cfg.photoUrl.trim())) {
            imageUrl = cfg.photoUrl.trim();
          } else {
            imageUrl = `${origin}/api/avatar?p=${encodeURIComponent(slug)}${updatedTag}`;
          }
        }
      }
    }
  } catch { }

  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeImg = escapeHtml(imageUrl);
  const pageUrl = escapeHtml(slug === 'main' ? origin : `${origin}/?p=${encodeURIComponent(slug)}`);

  let html = getBaseHtml();

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );

  html = html.replace(/<meta\s+property="og:image"[^>]*\/?>/gi, '');
  html = html.replace(/<meta\s+property="og:url"[^>]*\/?>/gi, '');
  html = html.replace(/<meta\s+name="twitter:image"[^>]*\/?>/gi, '');

  const extraMeta = [
    `<meta property="og:url" content="${pageUrl}" />`,
    `<meta property="og:image" content="${safeImg}" />`,
    `<meta name="twitter:image" content="${safeImg}" />`,
  ].join('\n    ');

  html = html.replace(
    /<link\s+rel="icon"[^>]*\/?>/i,
    `<link rel="icon" type="image/png" href="${safeImg}" />`
  );

  html = html.replace(/<\/head>/i, `    ${extraMeta}\n  </head>`);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=10, stale-while-revalidate=30');
  return res.status(200).send(html);
}
