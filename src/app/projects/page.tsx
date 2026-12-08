import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
            className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors group"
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
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Software prototypes, AI applications, and experiments I’ve built to explore real-world problem spaces.
            </p>
          </div>
        </div>

        {/* Project List */}
        <ProjectListClient projects={projects} />

        {/* Footer */}
        <footer className="pt-10 border-t border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Mohammad Aariz Khan. All rights reserved.</p>
          <p className="text-zinc-500 dark:text-zinc-600">Built with Next.js &amp; Tailwind CSS.</p>
        </footer>

      </div>
    </main>
  );
}
