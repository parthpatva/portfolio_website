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

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-[var(--nav-h)]">
        <header className="border-b border-border">
          <div className="site-shell page-masthead max-w-3xl">
            <Link
              href="/"
              className="type-body-sm inline-flex items-center gap-2 text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Home
            </Link>

            <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5">
              <div className="min-w-0">
                <p className="section-kicker">Writing</p>
                <h1 className="type-page mt-0.5 text-foreground text-balance">
                  Blog
                </h1>
              </div>
              <p className="type-lead max-w-md">
                Notes on FinTech platforms, backend services, and applied AI/ML —
                written for engineers shipping real product surfaces.
              </p>
            </div>
          </div>
        </header>

        <section className="site-section site-section--dense">
          <div className="site-shell max-w-3xl">
            {posts.length === 0 ? (
              <p className="text-muted">No posts yet. Check back soon.</p>
            ) : (
              <ol className="blog-index">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="blog-index__item">
                      <article>
                        <div className="type-meta flex flex-wrap items-center gap-x-3 gap-y-1 tracking-wide">
                          <time dateTime={post.publishedAt}>
                            {formatPostDate(post.publishedAt)}
                          </time>
                          <span aria-hidden className="text-border">
                            /
                          </span>
                          <span>
                            {estimateReadingMinutes(post.body)} min read
                          </span>
                        </div>
                        <h2 className="type-card mt-1 text-foreground text-balance">
                          {post.title}
                        </h2>
                        <p className="type-body-sm mt-1 max-w-2xl text-muted">
                          {post.description}
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {post.tags.map((tag) => (
                            <li key={tag} className="chip">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </article>
                    </Link>
                  </li>
                ))}
              </ol>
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
