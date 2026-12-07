import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ArcadePortal } from "@/components/ArcadePortal";
import {
  estimateReadingMinutes,
  formatPostDate,
  getAllPosts,
  type BlogPost,
} from "@/data/blog";
import { portfolio } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/seo";

const description =
  "Writing by Parth Patva on FinTech platforms, Spring Boot services, and applied AI/ML — practical notes from building software in Mumbai.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: {
    canonical: absoluteUrl("/blog"),
  },
  openGraph: {
    title: `Blog · ${portfolio.siteName}`,
    description,
    url: absoluteUrl("/blog"),
    type: "website",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-[var(--nav-h)]">
        <header className="border-b border-border">
          <div className="site-shell feed-masthead">
            <Link
              href="/"
              className="feed-masthead__nav type-body-sm inline-flex items-center gap-2 text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Home
            </Link>

            <div className="min-w-0">
              <p className="section-kicker">Writing</p>
              <h1 className="type-page mt-0.5 text-foreground text-balance">
                Blog
              </h1>
              <div className="feed-masthead__stats" aria-label="Blog stats">
                <span className="feed-stat">
                  <strong>{posts.length}</strong> posts
                </span>
                <span className="feed-stat">
                  FinTech · Spring · AI/ML
                </span>
              </div>
            </div>

            <p className="type-lead">
              Notes for engineers shipping real product surfaces — platforms,
              services, and applied ML without the demo tax.
            </p>
          </div>
        </header>

        <section className="site-section site-section--dense">
          <div className="site-shell">
            {posts.length === 0 ? (
              <p className="text-muted">No posts yet. Check back soon.</p>
            ) : (
              <div className="blog-board">
                {featured ? <FeaturedPost post={featured} /> : null}
                {rest.length > 0 ? (
                  <ul className="blog-grid">
                    {rest.map((post) => (
                      <li key={post.slug}>
                        <PostTile post={post} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <CommandPalette />
      <ArcadePortal />
    </>
  );
}

function FeaturedPost({ post }: { post: BlogPost }) {
  const minutes = estimateReadingMinutes(post.body);

  return (
    <Link href={`/blog/${post.slug}`} className="blog-feature">
      <div className="min-w-0">
        <p className="blog-feature__kicker">Latest</p>
        <h2 className="blog-feature__title text-balance">{post.title}</h2>
        <p className="blog-feature__meta">
          <time dateTime={post.publishedAt}>
            {formatPostDate(post.publishedAt)}
          </time>
          <span aria-hidden>·</span>
          <span>{minutes} min read</span>
        </p>
        <ul className="blog-feature__tags">
          {post.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <p className="blog-feature__desc">{post.description}</p>
    </Link>
  );
}

function PostTile({ post }: { post: BlogPost }) {
  const minutes = estimateReadingMinutes(post.body);

  return (
    <Link href={`/blog/${post.slug}`} className="blog-tile">
      <p className="blog-tile__meta">
        <time dateTime={post.publishedAt}>
          {formatPostDate(post.publishedAt)}
        </time>
        <span aria-hidden> · </span>
        <span>{minutes} min</span>
      </p>
      <h2 className="blog-tile__title text-balance">{post.title}</h2>
      <p className="blog-tile__desc">{post.description}</p>
      <ul className="blog-tile__tags">
        {post.tags.slice(0, 3).map((tag) => (
          <li key={tag} className="chip">
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  );
}
