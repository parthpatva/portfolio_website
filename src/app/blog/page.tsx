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
          <div className="site-shell max-w-3xl pb-12 pt-10 sm:pb-14 sm:pt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Home
            </Link>

            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Writing
            </p>
            <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[1.05] tracking-tightest text-foreground text-balance">
              Blog
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
              Notes on FinTech platforms, backend services, and applied AI/ML —
              written for engineers shipping real product surfaces.
            </p>
          </div>
        </header>

        <section className="site-section">
          <div className="site-shell max-w-3xl">
            {posts.length === 0 ? (
              <p className="text-muted">No posts yet. Check back soon.</p>
            ) : (
              <ol className="divide-y divide-border border-y border-border">
                {posts.map((post) => (
                  <li key={post.slug} className="py-7 sm:py-8">
                    <article>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-muted">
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
                      <h2 className="font-display mt-2 text-lg font-bold tracking-tight text-foreground text-balance sm:text-xl">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                        {post.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <li key={tag} className="chip">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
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
