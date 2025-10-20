import Link from 'next/link';

export default function TagList({
  tags,
  active,
}: {
  tags: string[];
  active?: string | null;
}) {
  const uniqueTags = Array.from(new Set(tags)).sort();
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href={{ pathname: '/blog' }}
        className={`text-xs rounded-full px-2 py-1 border ${
          !active ? 'bg-neutral-900 text-white dark:bg-white dark:text-black' : 'bg-neutral-100 dark:bg-neutral-800'
        }`}
      >
        全部
      </Link>
      {uniqueTags.map((tag) => (
        <Link
          key={tag}
          href={{ pathname: '/blog', query: { tag } }}
          className={`text-xs rounded-full px-2 py-1 border ${
            active === tag
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
              : 'bg-neutral-100 dark:bg-neutral-800'
          }`}
        >
          #{tag}
        </Link>
      ))}
    </div>
  );
}
