import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Let's Talk — Mohammad Aariz Khan",
  description: "Get in touch with Mohammad Aariz Khan for internships, collaborations, or questions.",
};

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const email = "khanaarizkhan008@gmail.com";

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
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              Let&rsquo;s talk
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              I’m currently open to software engineering internships, freelance projects, and interesting collaborations. If you have a problem worth building around, send me a note.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm email={email} location="Chennai, Tamil Nadu, India" />

        {/* Social Links Row */}
        <div className="space-y-4 pt-6 border-t border-zinc-200 dark:border-white/10">
          <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
            Other ways to connect
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/30 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all flex items-center gap-3.5 group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                <LinkedinIcon size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">LinkedIn</h3>
                <p className="text-xs text-zinc-500 font-mono">Connect professionally</p>
              </div>
            </a>

            <a
              href="https://github.com/khanaarizkhan008-spec"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/30 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all flex items-center gap-3.5 group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                <GithubIcon size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">GitHub</h3>
                <p className="text-xs text-zinc-500 font-mono">View repositories</p>
              </div>
            </a>

            <a
              href="https://x.com/rizz-khan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/30 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all flex items-center gap-3.5 group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                <TwitterIcon size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">Twitter / X</h3>
                <p className="text-xs text-zinc-500 font-mono">Follow updates</p>
              </div>
            </a>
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
