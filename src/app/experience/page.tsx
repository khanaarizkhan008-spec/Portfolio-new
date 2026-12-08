import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Award, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Education & Learning — Mohammad Aariz Khan",
  description: "Academic education and certifications of Mohammad Aariz Khan.",
};

export const dynamic = "force-dynamic";

export default function ExperiencePage() {
  const educationEntries = [
    {
      id: "edu-1",
      institution: "NxtWave Institute of Advanced Technologies — NIAT",
      degree: "B.Tech — Computer Science, AI/ML and Data Science",
      period: "2025–2029",
      location: "Chennai, India",
      notes: "Focused on core computer science foundations, AI/ML, data science, and full-stack software development.",
    },
    {
      id: "edu-2",
      institution: "B.S. Abdur Rahman Crescent Institute of Science and Technology",
      degree: "B.Tech — Computer Science, AI/ML and Data Science",
      period: "2025–2029",
      location: "Chennai, India",
      notes: "Undergraduate curriculum covering modern software engineering and computational data science.",
    },
    {
      id: "edu-3",
      institution: "Hosur Public School",
      degree: "Senior Secondary / PUC",
      period: "2023–2025",
      location: "Tamil Nadu, India",
      notes: "Senior secondary education with focus on science and mathematics.",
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
              Academics &amp; Learning
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              Education and learning
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              My current academic studies and verified learning workshops.
            </p>
          </div>
        </div>

        {/* Education Cards */}
        <div className="space-y-4">
          {educationEntries.map((edu) => (
            <div
              key={edu.id}
              className="p-6 sm:p-7 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-emerald-700 dark:text-emerald-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">{edu.location}</span>
                </div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                  {edu.degree}
                </h2>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                  {edu.institution}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 pt-1 leading-relaxed max-w-2xl">
                  {edu.notes}
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 px-3 py-1 rounded-full bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 self-start shrink-0">
                {edu.period}
              </span>
            </div>
          ))}
        </div>

        {/* Certification Card */}
        <div className="p-6 sm:p-7 rounded-2xl bg-zinc-50 dark:bg-zinc-900/70 border border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Award size={16} className="text-emerald-700 dark:text-emerald-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                Verified Certification
              </span>
            </div>
            <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
              AI Tools Workshop
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 font-mono">
              United Latino Students Association • June 2025
            </p>
            <p className="text-xs text-zinc-700 dark:text-zinc-300 max-w-xl leading-relaxed">
              Covered: AI productivity, workplace automation, AI business applications, and AI workflow optimization.
            </p>
          </div>

          <a
            href="https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997432705"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 font-semibold text-xs font-mono flex items-center justify-center gap-2 transition-colors shrink-0"
          >
            <span>Verify certificate</span>
            <ExternalLink size={13} />
          </a>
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
