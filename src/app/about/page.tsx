import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Code2, Sparkles, MapPin, GraduationCap, Heart, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "About Me — Mohammad Aariz Khan",
  description: "Learn more about Mohammad Aariz Khan, a Computer Science student in Chennai focused on AI/ML and full-stack development.",
};

export const dynamic = "force-dynamic";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 pt-14 sm:pt-20 pb-28 selection:bg-emerald-500/20 selection:text-emerald-200">
      <div className="w-full max-w-[1150px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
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
              Personal Narrative
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              About me
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Who I am, what drives my engineering exploration, and how I approach learning.
            </p>
          </div>
        </div>

        {/* Narrative & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Story Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 space-y-5 text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed shadow-xl">
              <p>
                I’m Mohammad Aariz Khan, a Computer Science student based in Chennai, India. My current focus is AI/ML, data science, and full-stack product development.
              </p>
              <p>
                I learn best by building. My recent projects explore legal information, misinformation analysis, and multi-model AI applications. I enjoy taking a complicated problem, reducing it to a usable first version, and then improving the parts that do not work.
              </p>
              <p>
                Rather than treating artificial intelligence as magic, I’m interested in understanding the practical engineering constraints: how context bounding affects retrieval accuracy, why disclaimers must be built into user flows, and how to normalize heterogeneous model APIs.
              </p>
              <p className="text-zinc-950 dark:text-white font-medium">
                I’m currently open to internships, collaborations, and opportunities where I can learn from experienced engineers while contributing to real products.
              </p>
            </div>

            {/* Guiding Principles */}
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/10 space-y-4">
              <h2 className="text-lg font-bold text-zinc-950 dark:text-white flex items-center gap-2">
                <Sparkles size={18} className="text-emerald-700 dark:text-emerald-400" />
                <span>What I Value in Software</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-white/5 space-y-1">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">1. Truthful Framing</span>
                  <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">Communicating tool limits clearly rather than overpromising autonomous capabilities.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-white/5 space-y-1">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">2. Iterative Feedback</span>
                  <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">Deploying a working flow quickly to discover the real failure modes.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-white/5 space-y-1">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">3. Practical Problem Scoping</span>
                  <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">Targeting concrete user pain points instead of generic demonstrations.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-white/5 space-y-1">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">4. Transparent Documentation</span>
                  <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">Writing down what broke and what was learned from every experiment.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Snapshot */}
          <div className="lg:col-span-4 space-y-5">
            
            <div className="p-6 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                Quick Facts
              </span>

              <div className="space-y-3 text-xs font-mono">
                <div className="flex items-start gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <MapPin size={15} className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Location</span>
                    <span>Chennai, Tamil Nadu, India</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <GraduationCap size={15} className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Education</span>
                    <span>B.Tech in CS (AI/ML &amp; Data Science)</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <Code2 size={15} className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Primary Focus</span>
                    <span>AI/ML Systems &amp; Full-Stack Web</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-200 dark:border-white/10">
                <Link
                  href="/contact"
                  className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Let&rsquo;s talk</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Social Links */}
            <div className="p-5 rounded-2xl bg-zinc-50/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">Socials</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/khanaarizkhan008-spec"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href="https://x.com/rizz-khan"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter Profile"
                  className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <TwitterIcon size={16} />
                </a>
              </div>
            </div>

          </div>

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
