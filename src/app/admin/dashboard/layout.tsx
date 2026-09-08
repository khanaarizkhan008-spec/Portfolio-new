"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  User, 
  Wrench, 
  Award,
  Mail,
  GraduationCap, 
  LogOut,
  ExternalLink
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Projects & Builds", href: "/admin/dashboard/projects", icon: Briefcase },
  { name: "Education & Learning", href: "/admin/dashboard/experience", icon: GraduationCap },
  { name: "Certifications", href: "/admin/dashboard/certifications", icon: Award },
  { name: "Technical Toolbox", href: "/admin/dashboard/skills", icon: Wrench },
  { name: "Build Notes", href: "/admin/dashboard/posts", icon: FileText },
  { name: "Contact Inquiries", href: "/admin/dashboard/messages", icon: Mail },
  { name: "Profile & Identity", href: "/admin/dashboard/profile", icon: User },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-zinc-950 flex flex-col sticky top-0 h-screen shrink-0">
        <div className="p-6 border-b border-white/5 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-lg font-bold tracking-tight text-white">Portfolio Admin</h2>
          </div>
          <p className="text-xs text-zinc-400 font-mono">CMS &amp; Content Management</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive 
                    ? "bg-white text-zinc-950 font-semibold shadow-sm" 
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={16} className={isActive ? "text-zinc-950" : "text-zinc-400"} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:bg-white/5 hover:text-white transition-all"
          >
            <span>View Live Site</span>
            <ExternalLink size={13} />
          </Link>

          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs font-mono text-red-400 hover:bg-red-950/30 transition-all cursor-pointer"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-10">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
