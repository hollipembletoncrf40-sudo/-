import Link from 'next/link';
import PostCard from '@/components/PostCard';
import TagList from '@/components/TagList';
import { getAllPostsMeta } from '@/lib/mdx';
import { PAGE_SIZE } from '@/lib/config';

export const metadata = {
  title: '博客',
  description: '文章列表',
};

export default function BlogPage({
  searchParams,
}: {
  searchParams: { page?: string; tag?: string };
}) {
  const page = Math.max(parseInt(searchParams?.page || '1', 10) || 1, 1);
  const tag = searchParams?.tag || undefined;

  const all = getAllPostsMeta();
  const filtered = tag ? all.filter((p) => p.tags?.includes(tag)) : all;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const paged = filtered.slice(start, start + PAGE_SIZE);

  const allTags = all.flatMap((p) => p.tags || []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">文章</h1>
      <TagList tags={allTags} active={tag || null} />
      <div className="grid gap-4">
        {paged.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
        {paged.length === 0 && <p className="text-sm text-neutral-500">没有找到相关文章。</p>}
      </div>
      <div className="flex items-center justify-between text-sm">
        <Link
          href={{ pathname: '/blog', query: { ...(tag ? { tag } : {}), page: Math.max(1, page - 1) } }}
          className={`underline underline-offset-2 ${page <= 1 ? 'pointer-events-none opacity-50' : ''}`}
        >
          ← 上一页
        </Link>
        <span>
          第 {Math.min(page, totalPages)} / {totalPages} 页
        </span>
        <Link
          href={{ pathname: '/blog', query: { ...(tag ? { tag } : {}), page: Math.min(totalPages, page + 1) } }}
          className={`underline underline-offset-2 ${
            page >= totalPages ? 'pointer-events-none opacity-50' : ''
          }`}
        >
          下一页 →
        </Link>
      </div>
    </div>
  );
}
