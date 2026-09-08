import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  MapPin, 
  FileText, 
  GraduationCap, 
  Award, 
  ExternalLink, 
  Calendar,
  CheckCircle2,
  Code2,
  Sparkles,
  Layers,
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import ProjectCard, { ProjectData } from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default function Home() {
  // 1. Projects Data (Strictly authentic projects)
  const projects: ProjectData[] = [
    {
      id: "nyaya",
      title: "Nyaya",
      shortDescription: "A legal information assistant designed to help people understand where to start when dealing with an Indian legal issue.",
      detailedDescription: "I built a Next.js interface, connected the Groq and FastAPI services, and added a retrieval layer for legal information. The main challenge was making the answers useful without presenting them as professional legal advice, so the product includes clear disclaimers and a constrained response flow.",
      role: "Frontend architecture, API integration, and retrieval layer setup.",
      technicalChallenge: "Structuring reliable retrieval and guardrails so users receive structured legal context without presenting outputs as binding legal counsel.",
      learnings: "Disclaimers and system prompts need to be baked directly into the interaction design, not just appended as fine print. Keeping responses grounded requires tight context scoping.",
      technologies: ["Next.js", "FastAPI", "Groq", "RAG"],
      status: "Live prototype",
      liveUrl: "https://nyaya-frontend-gules.vercel.app/",
      disclaimer: "This is an educational and informational prototype, not a substitute for professional legal advice.",
    },
    {
      id: "freeverse-ai",
      title: "FreeVerse AI",
      shortDescription: "A multi-model chat interface that lets users experiment with several free and low-cost AI model providers in one place.",
      detailedDescription: "I built a chatbot interface focused on experimenting with different model providers and simplifying the experience of switching between them.",
      role: "Interface design, multi-model API orchestration, and provider switching logic.",
      technicalChallenge: "Normalizing differing provider response schemas and handling token rate limits gracefully across providers.",
      learnings: "Model APIs vary considerably in latency, parameter formats, and error codes. Abstracting provider calls behind unified adapter functions made UI switching immediate.",
      technologies: ["Next.js", "OpenRouter", "REST APIs", "Render"],
      status: "Live prototype",
      liveUrl: "https://freeverse-ai.onrender.com/",
      disclaimer: "Provider availability and token limits depend on current upstream provider terms and quotas.",
    },
    {
      id: "truthlens",
      title: "TruthLens",
      shortDescription: "A fact-checking workflow that combines search results and AI-assisted claim analysis.",
      detailedDescription: "The application lets users submit articles, claims, or news snippets and receive a structured analysis supported by web search. Clearly explain that the tool is an experimental assistant and does not guarantee that every conclusion is correct.",
      role: "End-to-end prototype build, SerpAPI query pipeline, and claim breakdown formatting.",
      technicalChallenge: "Synthesizing live search results with LLM reasoning to evaluate claims while making experimental limitations explicit.",
      learnings: "Evaluating veracity is nuanced; search snippets alone are not ground truth. Presenting source links alongside confidence caveats is crucial for user trust.",
      technologies: ["Next.js", "React", "SerpAPI", "Groq API"],
      status: "Live prototype",
      liveUrl: "https://truth-lens-lyart-kappa.vercel.app/",
      disclaimer: "Experimental assistant tool; does not guarantee that every conclusion is correct. Always verify with primary sources.",
    },
  ];

  // 2. How I Work Steps
  const workflowSteps = [
    {
      step: "01",
      title: "Start with a real problem",
      description: "I try to understand who the product is for and what makes the problem difficult.",
    },
    {
      step: "02",
      title: "Build a small usable version",
      description: "I focus on a working flow before adding unnecessary complexity.",
    },
    {
      step: "03",
      title: "Test the rough parts",
      description: "I look for confusing interactions, unreliable outputs, and technical bottlenecks.",
    },
    {
      step: "04",
      title: "Document what I learn",
      description: "I try to record both what worked and what I would change next time.",
    },
  ];

  // 3. Technical Toolbox Groups
  const toolboxGroups = [
    {
      title: "I use regularly",
      skills: ["TypeScript", "Next.js", "React", "JavaScript", "REST APIs", "Git", "Vercel"],
      highlight: true,
    },
    {
      title: "I have worked with",
      skills: ["Python", "FastAPI", "Express", "MongoDB", "SQLite", "Groq", "OpenRouter", "SerpAPI", "LangChain", "RAG systems"],
      highlight: false,
    },
    {
      title: "Currently exploring",
      skills: ["AI/ML systems", "Data science", "Reliable evaluation for AI applications", "Distributed systems", "WebSocket architecture", "Cloud infrastructure"],
      highlight: false,
    },
  ];

  // 4. Build Notes (Genuine project reflections)
  const buildNotes = [
    {
      id: "note-1",
      title: "What I learned while building Nyaya",
      date: "July 2025",
      excerpt: "Building a retrieval pipeline for Indian legal information taught me why disclaimer design and strict prompt bounding are just as critical as embedding similarity.",
      category: "RAG & UX Design",
      readTime: "4 min read",
      slug: "what-i-learned-building-nyaya",
    },
    {
      id: "note-2",
      title: "Designing disclaimers for experimental AI applications",
      date: "August 2025",
      excerpt: "Why honest UX caveats and traceable sources build more long-term credibility than claiming autonomous perfection in AI prototypes.",
      category: "AI Ethics & Interface",
      readTime: "5 min read",
      slug: "designing-disclaimers-ai-tools",
    },
    {
      id: "note-3",
      title: "Orchestrating multi-model providers with FreeVerse AI",
      date: "September 2025",
      excerpt: "Handling differing response schemas, stream payloads, and fluctuating rate limits across budget and open-weights model providers.",
      category: "Full-Stack API Integration",
      readTime: "4 min read",
      slug: "orchestrating-multi-model-providers",
    },
  ];

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-200">
      
      {/* Container */}
      <div className="w-full max-w-[1150px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20 space-y-20 sm:space-y-28">
        
        {/* ======================================================= */}
        {/* 1. HERO SECTION */}
        {/* ======================================================= */}
        <section id="hero" className="space-y-8 pt-4 sm:pt-8 scroll-mt-28">
          
          {/* Eyebrow & Status Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <span className="text-emerald-400 font-semibold tracking-wider uppercase">
              COMPUTER SCIENCE STUDENT · AI/ML · FULL-STACK DEVELOPMENT
            </span>
            <div className="inline-flex items-center gap-2 text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Open to internships &amp; collaborations</span>
            </div>
          </div>

          {/* Main Name & Headline */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Mohammad Aariz Khan
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-medium text-zinc-300 leading-snug max-w-3xl">
              Building practical software around complicated problems.
            </p>
          </div>

          {/* Bio Description */}
          <div className="max-w-2xl">
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
              I’m a Computer Science student based in Chennai, India, focused on AI/ML, data science, and full-stack development. I build web applications and AI tools that make complex information easier to understand and use.
            </p>
          </div>

          {/* CTAs & Social Links Row */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            
            <a
              href="#work"
              className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition-colors shadow-sm"
            >
              <span>View my work</span>
              <ArrowRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white font-medium text-xs tracking-wider uppercase border border-white/10 transition-colors flex items-center gap-2"
            >
              <LinkedinIcon size={14} />
              <span>Connect on LinkedIn</span>
            </a>

            <a
              href="mailto:khanaarizkhan008@gmail.com?subject=Resume%20Request%20-%20Mohammad%20Aariz%20Khan"
              className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white font-mono text-xs tracking-wider uppercase border border-white/10 transition-colors flex items-center gap-2"
            >
              <FileText size={14} />
              <span>Download resume</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2 sm:ml-auto pt-2 sm:pt-0">
              <a
                href="https://github.com/khanaarizkhan008-spec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="p-2.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-white/10 hover:border-white/25 transition-all"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="p-2.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-white/10 hover:border-white/25 transition-all"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href="https://x.com/rizz-khan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X Profile"
                title="Twitter / X"
                className="p-2.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-white/10 hover:border-white/25 transition-all"
              >
                <TwitterIcon size={16} />
              </a>
            </div>

          </div>

          {/* Compact Information Row */}
          <div className="pt-6 border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-zinc-400">
              <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-white/5 flex items-center gap-2.5">
                <MapPin size={15} className="text-emerald-400 shrink-0" />
                <span>Chennai, India</span>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-white/5 flex items-center gap-2.5">
                <Code2 size={15} className="text-emerald-400 shrink-0" />
                <span>AI/ML and Data Science</span>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-white/5 flex items-center gap-2.5">
                <Sparkles size={15} className="text-emerald-400 shrink-0" />
                <span>Open to opportunities</span>
              </div>
            </div>
          </div>

        </section>

        {/* ======================================================= */}
        {/* 2. SELECTED WORK SECTION (GLIMPSE) */}
        {/* ======================================================= */}
        <section id="work" className="space-y-8 scroll-mt-28">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Portfolio &amp; Builds
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Selected work
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
                These are the products I’ve spent the most time building, breaking, and improving. Some are polished prototypes; others are experiments that taught me something important.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group self-start sm:self-auto"
            >
              <span>View all projects</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>

        </section>

        {/* ======================================================= */}
        {/* 3. ABOUT SECTION (GLIMPSE) */}
        {/* ======================================================= */}
        <section id="about" className="space-y-6 scroll-mt-28">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Background
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                About me
              </h2>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group self-start sm:self-auto"
            >
              <span>Read full story</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-4 text-base sm:text-lg text-zinc-300 leading-relaxed shadow-xl">
            <p>
              I’m Mohammad Aariz Khan, a Computer Science student based in Chennai, India. My current focus is AI/ML, data science, and full-stack product development.
            </p>
            <p>
              I learn best by building. My recent projects explore legal information, misinformation analysis, and multi-model AI applications. I enjoy taking a complicated problem, reducing it to a usable first version, and then improving the parts that do not work.
            </p>
            <p className="text-zinc-200 font-medium">
              I’m currently open to internships, collaborations, and opportunities where I can learn from experienced engineers while contributing to real products.
            </p>
          </div>

        </section>

        {/* ======================================================= */}
        {/* 4. HOW I WORK SECTION (GLIMPSE) */}
        {/* ======================================================= */}
        <section id="how-i-work" className="space-y-6 scroll-mt-28">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Engineering Mindset
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                How I work
              </h2>
            </div>

            <Link
              href="/how-i-work"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group self-start sm:self-auto"
            >
              <span>Explore full framework</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {workflowSteps.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-zinc-900/50 border border-white/10 space-y-2 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </section>

        {/* ======================================================= */}
        {/* 5. EDUCATION AND CERTIFICATION (GLIMPSE) */}
        {/* ======================================================= */}
        <section id="education" className="space-y-6 scroll-mt-28">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Academics &amp; Credentials
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Education and learning
              </h2>
            </div>

            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group self-start sm:self-auto"
            >
              <span>View full timeline</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="space-y-4">
            
            {/* Degree Entry 1: NIAT */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-emerald-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Undergraduate Degree</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  B.Tech — Computer Science, AI/ML and Data Science
                </h3>
                <p className="text-sm text-zinc-300 font-medium">
                  NxtWave Institute of Advanced Technologies — NIAT
                </p>
                <p className="text-xs text-zinc-400 font-mono">Chennai, India</p>
              </div>
              <span className="text-xs font-mono text-zinc-400 px-3 py-1 rounded-full bg-white/5 border border-white/10 self-start">
                2025–2029
              </span>
            </div>

            {/* Degree Entry 2: B.S. Abdur Rahman Crescent Institute */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-emerald-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Undergraduate Degree</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  B.Tech — Computer Science, AI/ML and Data Science
                </h3>
                <p className="text-sm text-zinc-300 font-medium">
                  B.S. Abdur Rahman Crescent Institute of Science and Technology
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-400 px-3 py-1 rounded-full bg-white/5 border border-white/10 self-start">
                2025–2029
              </span>
            </div>

            {/* Senior Secondary */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-zinc-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Senior Secondary / High School</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  Senior Secondary / PUC
                </h3>
                <p className="text-sm text-zinc-300 font-medium">
                  Hosur Public School
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-400 px-3 py-1 rounded-full bg-white/5 border border-white/10 self-start">
                2023–2025
              </span>
            </div>

            {/* Certification Card */}
            <div className="p-6 rounded-2xl bg-zinc-900/70 border border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-emerald-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    Verified Certification
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  AI Tools Workshop
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  United Latino Students Association • June 2025
                </p>
                <p className="text-xs text-zinc-300 max-w-xl leading-relaxed">
                  Covered: AI productivity, workplace automation, AI business applications, and AI workflow optimization.
                </p>
              </div>

              <a
                href="https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997432705"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs font-mono flex items-center justify-center gap-2 transition-colors shrink-0"
              >
                <span>Verify certificate</span>
                <ExternalLink size={13} />
              </a>
            </div>

          </div>

        </section>

        {/* ======================================================= */}
        {/* 6. TECHNICAL TOOLBOX SECTION (GLIMPSE) */}
        {/* ======================================================= */}
        <section id="toolbox" className="space-y-6 scroll-mt-28">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Skills &amp; Technologies
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Technical toolbox
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
                An honest snapshot of what I work with day-to-day versus what I have experimented with or am currently exploring.
              </p>
            </div>

            <Link
              href="/skills"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group self-start sm:self-auto"
            >
              <span>View full toolbox</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {toolboxGroups.map((group) => (
              <div
                key={group.title}
                className={`p-6 rounded-2xl border flex flex-col justify-between space-y-4 ${
                  group.highlight
                    ? "bg-zinc-900/80 border-emerald-500/30"
                    : "bg-zinc-900/50 border-white/10"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-white font-bold">
                      {group.title}
                    </h3>
                    {group.highlight && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-zinc-300 font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* ======================================================= */}
        {/* 7. BUILD NOTES / ARTICLES SECTION (GLIMPSE) */}
        {/* ======================================================= */}
        <section id="notes" className="space-y-6 scroll-mt-28">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Learnings &amp; Reflections
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Build notes
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
                Honest notes and post-mortems from building prototypes, testing AI models, and refining user flows.
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group self-start sm:self-auto"
            >
              <span>View all notes</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="space-y-4">
            {buildNotes.map((note) => (
              <Link
                key={note.id}
                href={`/blog/${note.slug}`}
                className="group block p-6 sm:p-7 rounded-2xl bg-zinc-900/50 border border-white/10 hover:border-white/25 hover:bg-zinc-900 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <span>{note.date}</span>
                      <span>•</span>
                      <span className="text-emerald-400">{note.category}</span>
                      <span>•</span>
                      <span>{note.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {note.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono font-semibold text-zinc-300 group-hover:text-white shrink-0 self-start sm:self-center">
                    <span>Read note</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </section>

        {/* ======================================================= */}
        {/* 8. CONTACT SECTION (GLIMPSE) */}
        {/* ======================================================= */}
        <section id="contact" className="space-y-6 scroll-mt-28">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Contact
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Let&rsquo;s talk
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 group self-start sm:self-auto"
            >
              <span>Full contact page</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <ContactForm email="khanaarizkhan008@gmail.com" location="Chennai, Tamil Nadu, India" />

        </section>

        {/* ======================================================= */}
        {/* 9. FOOTER */}
        {/* ======================================================= */}
        <footer className="pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400 text-center sm:text-left">
          <div>
            <p className="text-zinc-300">Mohammad Aariz Khan • Chennai, India</p>
            <p className="text-[11px] text-zinc-400">Computer Science Student · AI/ML &amp; Full-Stack</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/khanaarizkhan008-spec"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/rizz-khan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              X / Twitter
            </a>
            <a
              href="mailto:khanaarizkhan008@gmail.com"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Email
            </a>
          </div>
        </footer>

      </div>
    </main>
  );
}
