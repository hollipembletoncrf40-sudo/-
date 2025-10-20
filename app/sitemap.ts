import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { getAllPostsMeta } from '@/lib/mdx';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL.replace(/\/$/, '');
  const routes = ['', '/blog', '/about'].map((p) => ({
    url: `${base}${p || '/'}`,
    lastModified: new Date(),
  }));

  const posts = getAllPostsMeta().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...routes, ...posts];
}
