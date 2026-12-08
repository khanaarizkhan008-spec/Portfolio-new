import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Technical Toolbox — Mohammad Aariz Khan",
  description: "Technologies, frameworks, and tools used by Mohammad Aariz Khan.",
};

export const dynamic = "force-dynamic";

export default function SkillsPage() {
  const toolboxGroups = [
    {
      title: "I use regularly",
      description: "Technologies and tools I write code in frequently and rely on for day-to-day development.",
      skills: ["TypeScript", "Next.js", "React", "JavaScript", "REST APIs", "Git", "Vercel"],
      highlight: true,
    },
    {
      title: "I have worked with",
      description: "Libraries, backend tools, databases, and AI model providers I have built prototypes or integrated with.",
      skills: ["Python", "FastAPI", "Express", "MongoDB", "SQLite", "Groq", "OpenRouter", "SerpAPI", "LangChain", "RAG systems"],
      highlight: false,
    },
    {
      title: "Currently exploring",
      description: "Areas of interest and topics I am reading about, experimenting with, or actively learning.",
      skills: ["AI/ML systems", "Data science", "Reliable evaluation for AI applications", "Distributed systems", "WebSocket architecture", "Cloud infrastructure"],
      highlight: false,
    },
  ];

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
              Technologies &amp; Tools
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              Technical toolbox
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              An honest snapshot of what I work with day-to-day versus what I have experimented with or am currently exploring.
            </p>
          </div>
        </div>

        {/* 3 Groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {toolboxGroups.map((group) => (
            <div
              key={group.title}
              className={`p-6 sm:p-7 rounded-2xl border flex flex-col justify-between space-y-4 shadow-xl ${
                group.highlight
                  ? "bg-zinc-100/80 dark:bg-zinc-900/80 border-emerald-500/30"
                  : "bg-zinc-50/70 dark:bg-zinc-900/50 border-zinc-200 dark:border-white/10"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-mono uppercase tracking-wider text-zinc-950 dark:text-white font-bold flex items-center gap-2">
                    <Code2 size={16} className="text-emerald-700 dark:text-emerald-400" />
                    <span>{group.title}</span>
                  </h2>
                  {group.highlight && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                      Active
                    </span>
                  )}
                </div>

                <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-zinc-900/5 dark:bg-white/5 border border-zinc-200/70 dark:border-white/5 text-xs text-zinc-700 dark:text-zinc-300 font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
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
