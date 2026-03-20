import { notFound } from "next/navigation";
import { getBlogPost, getBlogPostSlugs } from "@/lib/cms";
import { formatDate } from "@/lib/utils";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getBlogPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHeader title={post.title} description={post.description} />
      <article className="px-6 py-16 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-8">
          <time>{formatDate(post.date)}</time>
          <span>•</span>
          <span>{post.category}</span>
          <span>•</span>
          <span>{post.author}</span>
        </div>
        <div className="prose prose-lg max-w-none">
          {post.content.split("\n").map((paragraph, index) => (
            <p key={index} className="mb-4 text-gray-700 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </>
  );
}
