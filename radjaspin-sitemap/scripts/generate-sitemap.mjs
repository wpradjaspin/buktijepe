const SITE_URL = 'https://wpradjaspin.github.io/buktijepe/';
const API_URL = 'https://radjaspin-api.simeryoay.workers.dev/';

const categories = [
  'slot-game',
  'live-game',
  'fishing-game',
  'sport-game',
];

function xmlEscape(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  })[char]);
}

function getPosts(payload) {
  if (Array.isArray(payload?.posts)) return payload.posts;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.data?.posts)) return payload.data.posts;
  return null;
}

function validDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

async function main() {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'publicListPosts' }),
  });

  if (!response.ok) {
    throw new Error(`RADJASPIN API returned HTTP ${response.status}`);
  }

  const payload = await response.json();
  if (payload?.success !== true) {
    throw new Error(payload?.message || 'API tidak mengembalikan success=true.');
  }

  const allPosts = getPosts(payload);
  if (!allPosts) {
    throw new Error('Format daftar artikel dari API tidak dikenali. Sitemap tidak diubah.');
  }

  const published = allPosts.filter((post) =>
    String(post?.status || '').trim().toLowerCase() === 'published'
  );

  const entries = new Map();
  const add = (url, lastmod = '') => entries.set(url, lastmod);

  add(SITE_URL);
  for (const category of categories) {
    const url = new URL(SITE_URL);
    url.searchParams.set('kategori', category);
    add(url.toString());
  }

  const contactUrl = new URL(SITE_URL);
  contactUrl.searchParams.set('halaman', 'contact');
  add(contactUrl.toString());

  for (const post of published) {
    const slug = String(post?.slug || post?.post_id || '').trim();
    if (!slug) continue;
    const url = new URL(SITE_URL);
    url.searchParams.set('slug', slug);
    add(url.toString(), validDate(post.published_at || post.updated_at || post.created_at));
  }

  const urls = [...entries.entries()].map(([loc, lastmod]) => {
    return [
      '  <url>',
      `    <loc>${xmlEscape(loc)}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      '  </url>',
    ].join('\n');
  });

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  await import('node:fs/promises').then(({ writeFile }) =>
    writeFile('sitemap.xml', sitemap, 'utf8')
  );

  console.log(`Sitemap berhasil dibuat: ${published.length} artikel Published, ${entries.size} URL total.`);
}

main().catch((error) => {
  console.error('Gagal membuat sitemap:', error.message);
  process.exitCode = 1;
});
