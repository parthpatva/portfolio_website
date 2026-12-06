import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";
import { BlogBody } from "@/components/BlogBody";
import {
  estimateReadingMinutes,
  formatPostDate,
  getAllPosts,
  getPost,
} from "@/data/blog";
import { portfolio } from "@/data/portfolio";
import { absoluteUrl, siteUrl } from "@/lib/seo";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return { title: "Post not found" };
  }

  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} · ${portfolio.siteName}`,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [portfolio.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blog/${post.slug}`);
  const minutes = estimateReadingMinutes(post.body);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Person",
      name: portfolio.name,
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: portfolio.name,
      url: siteUrl,
    },
    mainEntityOfPage: url,
    keywords: post.tags.join(", "),
    inLanguage: "en-IN",
    url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="pt-[var(--nav-h)]">
        <article className="border-b border-border">
          <header className="site-shell max-w-3xl pb-10 pt-10 sm:pb-12 sm:pt-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Blog
            </Link>

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-muted">
              <time dateTime={post.publishedAt}>
                {formatPostDate(post.publishedAt)}
              </time>
              <span aria-hidden className="text-border">
                /
              </span>
              <span>{minutes} min read</span>
            </div>

            <h1 className="font-display mt-3 text-[clamp(1.85rem,4.5vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-foreground text-balance">
              {post.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {post.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <div className="site-shell max-w-3xl pb-16 sm:pb-20">
            <BlogBody body={post.body} />
          </div>
        </article>
      </main>
      <Footer />
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}
