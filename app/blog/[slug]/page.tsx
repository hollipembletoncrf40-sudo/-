import { getPostBySlug, getPostSlugs } from '@/lib/mdx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const { meta } = await getPostBySlug(params.slug);
    return {
      title: meta.title,
      description: meta.description,
      openGraph: {
        title: meta.title,
        description: meta.description,
        type: 'article',
      },
    };
  } catch (e) {
    return {};
  }
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  try {
    const { content, meta } = await getPostBySlug(params.slug);
    const date = new Date(meta.date);
    const dateText = isNaN(date.getTime()) ? meta.date : date.toISOString().slice(0, 10);
    return (
      <article className="prose">
        <Link href="/blog" className="no-underline text-sm">← 返回列表</Link>
        <h1>{meta.title}</h1>
        <p className="text-sm text-neutral-500">{dateText}</p>
        {content}
      </article>
    );
  } catch (e) {
    notFound();
  }
}
