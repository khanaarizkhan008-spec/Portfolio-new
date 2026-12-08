import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { marked } from "marked";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

const fallbackPosts: Record<string, {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  createdAt: string;
}> = {
  "what-i-learned-building-nyaya": {
    title: "What I Learned While Building Nyaya",
    slug: "what-i-learned-building-nyaya",
    excerpt: "Building a retrieval pipeline for Indian legal information taught me why disclaimer design and strict prompt bounding are just as critical as embedding similarity.",
    createdAt: "2025-07-20",
    content: `# What I Learned While Building Nyaya

Nyaya is an experimental legal information assistant designed to help people understand where to begin when navigating an Indian legal question.

## The Core Challenge
Legal queries have zero tolerance for hallucinations. In India's multi-layered legal framework, generic LLM outputs frequently invent section numbers or frame tentative summaries as authoritative legal advice.

## Technical Architecture
- **Interface**: Next.js App Router with clean markdown rendering.
- **Inference**: FastAPI backend integrated with Groq for low-latency token streaming.
- **Retrieval Layer**: Document chunks mapped to verified procedural guides, RTI workflows, and legal aid processes.

## Key Design Principles
1. **Interactive Disclaimers**: Disclaimers cannot be buried in the footer. They must be present at the prompt level and in the resulting response cards.
2. **Context Bounding**: Constraining generation strictly to verified procedural pathways rather than allowing open-ended statutory extrapolation.
3. **Primary Source Redirection**: Encouraging consultation with registered legal counsel for formal representation.`,
  },
  "designing-disclaimers-ai-tools": {
    title: "Designing Disclaimers for Experimental AI Applications",
    slug: "designing-disclaimers-ai-tools",
    excerpt: "Why honest UX caveats and traceable sources build more long-term credibility than claiming autonomous perfection in AI prototypes.",
    createdAt: "2025-08-14",
    content: `# Designing Disclaimers for Experimental AI Applications

When building AI tools as a student developer, there is a strong temptation to adopt marketing rhetoric like "autonomous AI" or "100% verified intelligence." In practice, communicating limitations clearly builds far greater credibility.

## Why Caveats Build Trust
- **Probabilistic Nature**: Language models synthesize text from statistical associations; they are not authoritative verifiers.
- **Search Context Gaps**: Search APIs return snippets that may be outdated, paywalled, or opinion-based.
- **User Agency**: When users understand the bounds of a tool, they use it as an assistant rather than relying on it blindly.

## Practical UI Patterns
1. **Source Attribution**: Always display source links alongside extracted answers.
2. **Clear Framing**: Label tools as *educational assistants* or *research aids* rather than definitive arbitrators.
3. **Visible Warning Banners**: Include explicit notices that experimental tools may produce errors.`,
  },
  "orchestrating-multi-model-providers": {
    title: "Orchestrating Multi-Model Providers with FreeVerse AI",
    slug: "orchestrating-multi-model-providers",
    excerpt: "Handling differing response schemas, stream payloads, and fluctuating rate limits across budget and open-weights model providers.",
    createdAt: "2025-09-02",
    content: `# Orchestrating Multi-Model Providers with FreeVerse AI

FreeVerse AI was built to explore how developers can offer multi-model flexibility across various low-cost and open-weights model providers in a single unified interface.

## The Architecture
- **Unified Adapter**: A Next.js API route that maps heterogeneous provider payloads into a consistent streaming format.
- **Provider Switching**: A client state machine allowing instant model switches without losing conversation context.
- **Error & Quota Handling**: Graceful fallback states when upstream providers experience rate limits or cold starts.

## Takeaways
Abstracting model APIs early in development allows you to test emerging open-weights models rapidly without refactoring your UI logic.`,
  },
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  let post: any = null;
  try {
    post = await prisma.post.findUnique({
      where: { slug },
    });
  } catch {
    post = fallbackPosts[slug];
  }

  if (!post) {
    post = fallbackPosts[slug];
  }

  if (!post) {
    return { title: "Note not found — Mohammad Aariz Khan" };
  }

  return {
    title: `${post.title} — Mohammad Aariz Khan`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: Props) {
  const { slug } = await params;
  let post: any = null;

  try {
    post = await prisma.post.findUnique({
      where: { slug },
    });
  } catch {
    post = fallbackPosts[slug];
  }

  if (!post) {
    post = fallbackPosts[slug];
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex items-center justify-center p-6">
        <div className="text-center space-y-4 p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 max-w-md">
          <p className="text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 text-base">Note not found.</p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-semibold text-xs uppercase tracking-wider"
          >
            <ArrowLeft size={14} /> Back to Build Notes
          </Link>
        </div>
      </main>
    );
  }

  const html = await marked(post.content || "");

  return (
    <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 pt-14 sm:pt-20 pb-28 selection:bg-emerald-500/20 selection:text-emerald-200">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Back Link */}
        <div>
          <Link
            href="/#notes"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-emerald-400 transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to Build Notes
          </Link>
        </div>

        {/* Title & Meta */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-500 uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
              <Clock size={13} /> 4 min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
            {post.excerpt}
          </p>
        </div>

        {/* Markdown Content */}
        <div
          className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-p:text-zinc-300 prose-p:leading-relaxed prose-a:text-emerald-400 prose-code:text-emerald-700 dark:prose-code:text-emerald-300 prose-code:bg-zinc-900/5 dark:prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-white/10 space-y-5 pt-6 border-t border-zinc-200 dark:border-white/10"
          dangerouslySetInnerHTML={{ __html: html as string }}
        />

        {/* Bottom Navigation */}
        <div className="pt-10 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between">
          <Link
            href="/#notes"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900/5 dark:bg-white/5 hover:bg-white hover:text-zinc-950 text-zinc-700 dark:text-zinc-300 font-medium text-xs uppercase tracking-wider transition-all duration-200 border border-zinc-200 dark:border-white/10"
          >
            <ArrowLeft size={14} /> All Build Notes
          </Link>
        </div>

      </article>
    </main>
  );
}
