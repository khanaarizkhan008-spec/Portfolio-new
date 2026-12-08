import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import ProjectListClient, { ProjectItem } from "@/components/ProjectListClient";

export const metadata: Metadata = {
  title: "Projects — Mohammad Aariz Khan",
  description: "Explore selected AI tools and full-stack software prototypes built by Mohammad Aariz Khan.",
};

export const dynamic = "force-dynamic";

const fallbackProjects: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Nyaya",
    description: "A legal information assistant designed to help people understand where to start when dealing with an Indian legal issue.",
    tags: "Next.js, FastAPI, Groq, RAG",
    liveUrl: "https://nyaya-frontend-gules.vercel.app/",
    githubUrl: "https://github.com/khanaarizkhan008-spec",
    featured: true,
    order: 1,
  },
  {
    id: "proj-2",
    title: "FreeVerse AI",
    description: "A multi-model chat interface that lets users experiment with several free and low-cost AI model providers in one place.",
    tags: "Next.js, OpenRouter, REST APIs, Render",
    liveUrl: "https://freeverse-ai.onrender.com/",
    githubUrl: "https://github.com/khanaarizkhan008-spec",
    featured: true,
    order: 2,
  },
  {
    id: "proj-3",
    title: "TruthLens",
    description: "A fact-checking workflow that combines search results and AI-assisted claim analysis.",
    tags: "Next.js, React, SerpAPI, Groq API",
    liveUrl: "https://truth-lens-lyart-kappa.vercel.app/",
    githubUrl: "https://github.com/khanaarizkhan008-spec",
    featured: true,
    order: 3,
  },
];

export default async function ProjectsPage() {
  let projects: ProjectItem[] = [];
  try {
    const dbProjects = await prisma.project.findMany({
      orderBy: [{ featured: "desc" }, { order: "asc" }],
    });
    if (dbProjects && dbProjects.length > 0) {
      projects = dbProjects;
    } else {
      projects = fallbackProjects;
    }
  } catch {
    projects = fallbackProjects;
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 pt-14 sm:pt-20 pb-28 selection:bg-emerald-500/20 selection:text-emerald-200">
      <div className="w-full max-w-[1150px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* Top Back Navigation & Header */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
              Selected Builds
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              Projects
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Software prototypes, AI applications, and experiments I’ve built to explore real-world problem spaces.
            </p>
          </div>
        </div>

        {/* Project List */}
        <ProjectListClient projects={projects} />

        {/* Figma & Framer Designs Section */}
        <section className="space-y-6 pt-6 border-t border-zinc-200 dark:border-white/10">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
              UI/UX &amp; Motion
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Figma &amp; Framer Designs
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Interface systems, wireframes, and interactive motion explorations crafted in Figma and Framer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Figma Designs Card */}
            <div className="group rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-emerald-600/40 dark:hover:border-emerald-400/40 p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all shadow-sm dark:shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 flex items-center justify-center shadow-xs">
                    {/* Figma Logo */}
                    <svg width="20" height="20" viewBox="0 0 38 57" fill="none" aria-hidden="true">
                      <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
                      <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
                      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
                      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
                      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
                    </svg>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono font-medium">
                    <Layers size={12} />
                    UI / Systems
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-zinc-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    Figma Designs
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Component libraries, responsive web layouts, product wireframes, and AI interface concepts designed before writing production code.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["Design Systems", "Wireframing", "Prototyping", "Auto Layout"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="https://www.figma.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 text-xs font-semibold tracking-wide transition-colors"
              >
                <span>Open Figma Showcase</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            {/* Framer Designs Card */}
            <div className="group rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-emerald-600/40 dark:hover:border-emerald-400/40 p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all shadow-sm dark:shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 flex items-center justify-center shadow-xs text-zinc-950 dark:text-white">
                    {/* Framer Logo */}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
                    </svg>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono font-medium">
                    <Sparkles size={12} />
                    Interactive / Motion
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-zinc-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    Framer Designs
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Scroll-driven landing pages, spring-physics micro-interactions, and interactive web prototypes built in Framer.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["Scroll Motion", "Micro-interactions", "Landing Pages", "Responsive"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="https://www.framer.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 text-xs font-semibold tracking-wide transition-colors"
              >
                <span>Open Framer Showcase</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-10 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Mohammad Aariz Khan. All rights reserved.</p>
          <p className="text-zinc-500 dark:text-zinc-500">Built with Next.js &amp; Tailwind CSS.</p>
        </footer>

      </div>
    </main>
  );
}
