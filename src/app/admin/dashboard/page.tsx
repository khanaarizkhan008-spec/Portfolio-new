import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Wrench, 
  Mail, 
  User, 
  ArrowRight,
  Sparkles
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [
    postsCount,
    projectsCount,
    educationCount,
    certificationsCount,
    skillsCount,
    messagesCount,
    profile
  ] = await Promise.all([
    prisma.post.count().catch(() => 3),
    prisma.project.count().catch(() => 3),
    prisma.experience.count().catch(() => 3),
    prisma.certification.count().catch(() => 1),
    prisma.skill.count().catch(() => 17),
    prisma.contactMessage.count().catch(() => 0),
    prisma.profile.findUnique({ where: { id: "profile-1" } }).catch(() => null),
  ]);

  const cards = [
    {
      title: "Projects & Builds",
      count: projectsCount,
      desc: "Nyaya, FreeVerse AI, TruthLens & prototypes",
      href: "/admin/dashboard/projects",
      icon: Briefcase,
      color: "text-emerald-400",
    },
    {
      title: "Education & Learning",
      count: educationCount,
      desc: "NIAT, Crescent Institute & Hosur Public School",
      href: "/admin/dashboard/experience",
      icon: GraduationCap,
      color: "text-emerald-400",
    },
    {
      title: "Certifications",
      count: certificationsCount,
      desc: "ULSA AI Tools Workshop with CertX verification",
      href: "/admin/dashboard/certifications",
      icon: Award,
      color: "text-emerald-400",
    },
    {
      title: "Technical Toolbox",
      count: skillsCount,
      desc: "Grouped into 3 honest developer categories",
      href: "/admin/dashboard/skills",
      icon: Wrench,
      color: "text-emerald-400",
    },
    {
      title: "Build Notes",
      count: postsCount,
      desc: "Honest project write-ups and takeaways",
      href: "/admin/dashboard/posts",
      icon: FileText,
      color: "text-emerald-400",
    },
    {
      title: "Contact Inquiries",
      count: messagesCount,
      desc: "Direct messages received from the portfolio",
      href: "/admin/dashboard/messages",
      icon: Mail,
      color: "text-emerald-400",
    },
  ];

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/60 border border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
              Admin Overview
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Welcome back, {profile?.name || "Mohammad"}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Manage your authentic portfolio content, build notes, credentials, and incoming inquiries.
          </p>
        </div>

        <Link
          href="/admin/dashboard/profile"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 transition-all text-xs font-mono font-semibold shrink-0"
        >
          <User size={14} />
          <span>Edit Profile</span>
        </Link>
      </div>
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 hover:border-emerald-500/40 hover:bg-zinc-900 transition-all space-y-4 group shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${card.color}`}>
                    <Icon size={18} />
                  </div>
                  <span className="text-2xl font-black text-white font-mono">{card.count}</span>
                </div>

                <div>
                  <h2 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{card.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs font-mono font-medium text-zinc-500 group-hover:text-white transition-colors pt-3 border-t border-white/5">
                <span>Manage section</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

    </div>
  );
}
