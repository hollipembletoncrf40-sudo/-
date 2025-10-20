import Link from 'next/link';
import PostCard from '@/components/PostCard';
import { getAllPostsMeta } from '@/lib/mdx';

export default async function HomePage() {
  const posts = getAllPostsMeta().slice(0, 5);
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">欢迎来到我的博客 👋</h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          这里记录了我在前端开发、技术学习与生活中的所思所想。希望对你有所启发～
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">最新文章</h2>
          <Link href="/blog" className="text-sm underline underline-offset-2">
            查看全部 →
          </Link>
        </div>
        <div className="grid gap-4">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
