import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');
const PUBLIC_DIR = path.join(process.cwd(), 'public');

function getAllPostsMeta() {
  if (!fs.existsSync(POSTS_DIR)) return [] as any[];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf-8');
      const { data } = matter(raw);
      const slug = (data.slug as string) || file.replace(/\.mdx$/, '');
      return {
        title: (data.title as string) || slug,
        date: (data.date as string) || new Date().toISOString(),
        description: (data.description as string) || '',
        slug,
      };
    })
    .sort((a, b) => (new Date(b.date).getTime() || 0) - (new Date(a.date).getTime() || 0));
}

function escape(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generate() {
  const posts = getAllPostsMeta();
  const channel = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>我的博客</title>
    <link>${SITE_URL}</link>
    <description>分享前端、技术与生活点滴</description>
    ${posts
      .map((p) => `
    <item>
      <title>${escape(p.title)}</title>
      <link>${SITE_URL.replace(/\/$/, '')}/blog/${p.slug}</link>
      <guid>${SITE_URL.replace(/\/$/, '')}/blog/${p.slug}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${escape(p.description)}</description>
    </item>`)
      .join('\n')}
  </channel>
</rss>`;

  if (!fs.existsSync(PUBLIC_DIR)) fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'rss.xml'), channel);
  // eslint-disable-next-line no-console
  console.log('RSS generated: public/rss.xml');
}

if (require.main === module) {
  generate();
}
