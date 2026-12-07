import { createFileRoute } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import { Link } from "@/components/link"
import { PostList } from "@/components/post-list"
import { ARTICLES, ASIDES } from "@/lib/posts"
import { seo } from "@/lib/seo"

// Matches the .prose link style so the intro reads like the rest of the site.
const introLink =
  "underline decoration-purple-400/40 decoration-dashed underline-offset-4 transition-colors hover:text-purple-700 hover:decoration-purple-600/60 dark:decoration-purple-400/50 dark:hover:text-purple-300"

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Nik Cubrilovic | Data and AI engineering, infosec",
      description:
        "Nik Cubrilovic, an engineer in Sydney, writing about agents, evals, model training and security. Runs nineprimes and builds Revised and squirrelscan.",
      path: "/",
    }),
  component: HomePage,
})

function HomePage() {
  const latestArticles = ARTICLES.slice(0, 5)
  const latestAsides = ASIDES.slice(0, 5)

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-16">
        <h1 className="sr-only">Nik Cubrilovic</h1>
        <p className="text-lg leading-relaxed text-foreground">
          I'm Nik Cubrilovic, an engineer in Sydney working across data, AI and
          security. I run{" "}
          <a href="https://nineprimes.com" className={introLink}>
            nineprimes
          </a>
          , an Anthropic Cyber Verification Program partner, and I'm building{" "}
          <a href="https://getrevised.com" className={introLink}>
            Revised
          </a>{" "}
          and{" "}
          <a href="https://squirrelscan.com" className={introLink}>
            squirrelscan
          </a>
          . I write here about agents, evals, model training and the practical
          end of building with LLMs.
        </p>
        <Link
          href="/about"
          className="mt-5 inline-flex items-center rounded-md border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
        >
          More about me
        </Link>
      </div>

      {latestArticles.length > 0 && (
        <section className="mb-16">
          <div className="mb-8 flex items-center gap-4">
            <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Latest Articles
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>
          <PostList posts={latestArticles} showSections={false} />
          <Link
            href="/posts"
            className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-highlight"
          >
            View all articles
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      )}

      {latestAsides.length > 0 && (
        <section>
          <div className="mb-8 flex items-center gap-4">
            <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Latest Asides
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>
          <PostList posts={latestAsides} showSections={false} />
          <Link
            href="/asides"
            className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-highlight"
          >
            View all asides
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      )}
    </div>
  )
}
