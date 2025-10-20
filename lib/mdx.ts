import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';
import { compileMDX } from 'next-mdx-remote/rsc';
import { MDXComponents } from '@/components/MDXComponents';

export type PostFrontmatter = {
  title: string;
  date: string; // ISO-like string
  tags: string[];
  description: string;
  slug?: string;
  cover?: string;
};

export type PostMeta = Required<Omit<PostFrontmatter, 'slug'>> & { slug: string };

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

function ensurePostsDir() {
  if (!fs.existsSync(POSTS_DIR)) fs.mkdirSync(POSTS_DIR, { recursive: true });
}

export function getPostSlugs(): string[] {
  ensurePostsDir();
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}

export function getAllPostsMeta(): PostMeta[] {
  ensurePostsDir();
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.mdx'));
  const posts: PostMeta[] = files
    .map((file) => {
      const fullPath = path.join(POSTS_DIR, file);
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const { data } = matter(raw);
      const fm = data as Partial<PostFrontmatter>;
      const slug = fm.slug || file.replace(/\.mdx$/, '');
      return {
        title: fm.title || slug,
        date: fm.date || new Date().toISOString(),
        tags: fm.tags || [],
        description: fm.description || '',
        cover: fm.cover,
        slug,
      } satisfies PostMeta;
    })
    .sort((a, b) => (new Date(b.date).getTime() || 0) - (new Date(a.date).getTime() || 0));
  return posts;
}

export async function getPostBySlug(slug: string): Promise<{
  meta: PostMeta;
  content: React.ReactNode;
}> {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, 'utf-8');
  const { content, frontmatter } = await compileMDX<PostFrontmatter>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark' }]],
      },
    },
    components: MDXComponents as any,
  });

  const fm = frontmatter as PostFrontmatter;
  const meta: PostMeta = {
    title: fm.title,
    date: fm.date,
    tags: fm.tags || [],
    description: fm.description || '',
    cover: fm.cover,
    slug: fm.slug || slug,
  };

  return { meta, content };
}
