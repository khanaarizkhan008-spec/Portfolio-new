import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Build Notes — Mohammad Aariz Khan",
  description: "Honest project reflections, architecture learnings, and practical takeaways from building AI and full-stack software.",
};

export const dynamic = "force-dynamic";

const fallbackNotes = [
  {
    id: "post-1",
    title: "What I Learned While Building Nyaya",
    slug: "what-i-learned-building-nyaya",
    excerpt: "Building a retrieval pipeline for Indian legal information taught me why disclaimer design and strict prompt bounding are just as critical as embedding similarity.",
    createdAt: new Date("2025-07-20"),
  },
  {
    id: "post-2",
    title: "Designing Disclaimers for Experimental AI Applications",
    slug: "designing-disclaimers-ai-tools",
    excerpt: "Why honest UX caveats and traceable sources build more long-term credibility than claiming autonomous perfection in AI prototypes.",
    createdAt: new Date("2025-08-14"),
  },
  {
    id: "post-3",
    title: "Orchestrating Multi-Model Providers with FreeVerse AI",
    slug: "orchestrating-multi-model-providers",
    excerpt: "Handling differing response schemas, stream payloads, and fluctuating rate limits across budget and open-weights model providers.",
    createdAt: new Date("2025-09-02"),
  },
];

export default async function BlogPage() {
  let posts: any[] = [];
  try {
    posts = await prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    posts = fallbackNotes;
  }

  if (!posts || posts.length === 0) {
    posts = fallbackNotes;
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 pt-14 sm:pt-20 pb-28 selection:bg-emerald-500/20 selection:text-emerald-200">
      <div className="w-full max-w-[1150px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* Header */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
              Learnings &amp; Case Notes
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              Build notes
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Honest reflections and technical post-mortems from building prototypes, testing AI models, and refining user flows.
            </p>
          </div>
        </div>

        {/* Articles List */}
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block p-6 sm:p-7 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all shadow-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} />
                      {new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <Clock size={13} /> 4 min read
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white shrink-0 self-start sm:self-center">
                  <span>Read note</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <footer className="pt-10 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Mohammad Aariz Khan. All rights reserved.</p>
          <p className="text-zinc-500 dark:text-zinc-600">Built with Next.js &amp; Tailwind CSS.</p>
        </footer>

      </div>
    </main>
  );
}
