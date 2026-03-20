import Link from "next/link";
import { getBlogPosts } from "@/lib/cms";
import { formatDate } from "@/lib/utils";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - WasaaChat",
  description: "Latest news, updates, and insights from WasaaChat",
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <>
      <PageHeader
        title="Blog"
        description="Latest news, updates, and insights from WasaaChat"
      />
      <div className="px-6 py-16 max-w-5xl mx-auto">
        <div className="grid gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                <time>{formatDate(post.date)}</time>
                <span>•</span>
                <span>{post.category}</span>
                <span>•</span>
                <span>{post.author}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                <Link
                  href={`/resources/blog/${post.slug}`}
                  className="hover:text-blue-600 transition"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4">{post.description}</p>
              <Link
                href={`/resources/blog/${post.slug}`}
                className="text-blue-600 font-medium hover:text-blue-700 transition"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
