import Link from 'next/link';

export type PostMeta = {
  title: string;
  date: string; // ISO string
  tags: string[];
  description: string;
  slug: string;
  cover?: string;
};

export default function PostCard({ post }: { post: PostMeta }) {
  const date = new Date(post.date);
  const dateText = isNaN(date.getTime()) ? post.date : date.toISOString().slice(0, 10);
  return (
    <article className="border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
      <h3 className="text-lg font-semibold mb-2">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="text-sm text-neutral-500 mb-2">{dateText}</p>
      <p className="text-sm mb-3">{post.description}</p>
      <div className="flex flex-wrap gap-2">
        {post.tags?.map((tag) => (
          <Link
            key={tag}
            href={{ pathname: '/blog', query: { tag } }}
            className="text-xs rounded-full bg-neutral-100 dark:bg-neutral-800 px-2 py-1"
          >
            #{tag}
          </Link>
        ))}
      </div>
    </article>
  );
}
