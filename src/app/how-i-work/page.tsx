import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Terminal, Cpu, Search, FileCode2 } from "lucide-react";

export const metadata: Metadata = {
  title: "How I Work — Mohammad Aariz Khan",
  description: "The 4-step engineering workflow used by Mohammad Aariz Khan to build practical software.",
};

export const dynamic = "force-dynamic";

export default function HowIWorkPage() {
  const steps = [
    {
      step: "01",
      title: "Start with a real problem",
      summary: "I try to understand who the product is for and what makes the problem difficult.",
      details: [
        "Identify specific pain points rather than building generic clones.",
        "Assess whether the problem benefits from an LLM, a procedural script, or traditional deterministic logic.",
        "Define strict boundary constraints: what should the software explicitly NOT attempt to do?",
      ],
      icon: Search,
    },
    {
      step: "02",
      title: "Build a small usable version",
      summary: "I focus on a working flow before adding unnecessary complexity.",
      details: [
        "Construct an end-to-end vertical slice from input to response.",
        "Use lightweight prototyping tools (Next.js, FastAPI) to validate the core user journey within days.",
        "Prioritize prompt and interface ergonomics over premature architectural scaling.",
      ],
      icon: FileCode2,
    },
    {
      step: "03",
      title: "Test the rough parts",
      summary: "I look for confusing interactions, unreliable outputs, and technical bottlenecks.",
      details: [
        "Stress test edge queries, rate limits, and hallucination failure modes.",
        "Design defensive disclaimers and UI caveats directly into conversational flows.",
        "Refactor API connectors into resilient adapter layers with graceful fallbacks.",
      ],
      icon: Cpu,
    },
    {
      step: "04",
      title: "Document what I learn",
      summary: "I try to record both what worked and what I would change next time.",
      details: [
        "Publish transparent build notes analyzing technical trade-offs and architecture lessons.",
        "Keep project READMEs and case studies grounded in real metrics and truthful capabilities.",
        "Incorporate retrospective insights into the next iteration or project.",
      ],
      icon: Terminal,
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 pt-14 sm:pt-20 pb-28 selection:bg-emerald-500/20 selection:text-emerald-200">
      <div className="w-full max-w-[1150px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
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
              Engineering Workflow
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              How I work
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              A pragmatic 4-step approach to turning complex software ideas into working prototypes.
            </p>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="space-y-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="p-6 sm:p-8 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 transition-all space-y-4 shadow-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-sm">
                      {item.step}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
                      {item.title}
                    </h2>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 self-start sm:self-auto">
                    <Icon size={16} />
                  </div>
                </div>

                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 font-medium">
                  {item.summary}
                </p>

                <div className="pt-2 border-t border-zinc-200/70 dark:border-white/5">
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">
                    {item.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 size={15} className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Prompt */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">Have a problem worth exploring?</h3>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">Let’s discuss how we can build a focused prototype around it.</p>
          </div>
          <Link
            href="/contact"
            className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shrink-0"
          >
            <span>Let&rsquo;s talk</span>
            <ArrowRight size={14} />
          </Link>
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
