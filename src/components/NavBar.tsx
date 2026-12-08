"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  GraduationCap,
  HomeIcon,
  Layers,
  Mail,
  Moon,
  ScrollText,
  Sun,
  SunMoon,
  User,
  Wrench,
} from "lucide-react";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/dock";

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const favicon = document.getElementById("theme-favicon");
    if (isDark) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
      favicon?.setAttribute("href", "/icon-light.svg");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      favicon?.setAttribute("href", "/icon-dark.svg");
    }
  };

  const navItems = [
    {
      title: "Home",
      href: "/",
      isActive: pathname === "/",
      icon: (
        <HomeIcon className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      title: "About",
      href: "/about",
      isActive: pathname === "/about",
      icon: (
        <User className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      title: "Work",
      href: "/projects",
      isActive: pathname.startsWith("/projects"),
      icon: (
        <Briefcase className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      title: "Education",
      href: "/experience",
      isActive: pathname === "/experience",
      icon: (
        <GraduationCap className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      title: "How I Work",
      href: "/how-i-work",
      isActive: pathname === "/how-i-work",
      icon: (
        <Layers className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      title: "Toolbox",
      href: "/skills",
      isActive: pathname === "/skills",
      icon: (
        <Wrench className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      title: "Notes",
      href: "/blog",
      isActive: pathname.startsWith("/blog"),
      icon: (
        <ScrollText className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      title: "Contact",
      href: "/contact",
      isActive: pathname === "/contact",
      icon: (
        <Mail className="h-full w-full text-neutral-700 dark:text-neutral-200" />
      ),
    },
  ];

  return (
    <>
      {/* Mobile Top-Right Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle light and dark theme"
        title="Toggle theme"
        className="sm:hidden fixed top-4 right-4 z-50 p-2.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 text-neutral-700 dark:text-neutral-200 shadow-lg shadow-black/10 dark:shadow-black/40 transition-colors cursor-pointer"
      >
        <Sun size={18} className="hidden dark:block" />
        <Moon size={18} className="block dark:hidden" />
      </button>

      {/* Bottom Application Dock */}
      <div className="fixed bottom-3 left-1/2 z-50 max-w-[calc(100vw-0.75rem)] -translate-x-1/2 pointer-events-none">
      <div className="pointer-events-auto">
        <Dock
          panelHeight={isMobile ? 48 : 60}
          baseSize={isMobile ? 30 : 40}
          magnification={isMobile ? 34 : 72}
          distance={isMobile ? 0 : 130}
          className="items-end gap-1.5 px-2.5 pb-2 sm:gap-3.5 sm:px-4 sm:pb-2.5 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 shadow-xl shadow-black/10 dark:shadow-black/50"
        >
          {navItems.map((item) => (
            <DockItem
              key={item.href}
              aria-label={item.title}
              onClick={() => router.push(item.href)}
              className={`aspect-square rounded-full transition-colors ${
                item.isActive
                  ? "bg-emerald-500/15 ring-2 ring-emerald-600/60 dark:bg-emerald-400/15 dark:ring-emerald-400/60"
                  : "bg-zinc-100 hover:bg-zinc-200/80 dark:bg-neutral-800 dark:hover:bg-neutral-700"
              }`}
            >
              <DockLabel>{item.title}</DockLabel>
              <DockIcon>{item.icon}</DockIcon>
            </DockItem>
          ))}

          <div
            aria-hidden="true"
            className="h-5 sm:h-7 w-[1px] self-center bg-zinc-200 dark:bg-white/10 mx-0.5 shrink-0"
          />

          <DockItem
            aria-label="Toggle light and dark theme"
            onClick={toggleTheme}
            className="aspect-square rounded-full bg-zinc-100 hover:bg-zinc-200/80 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
          >
            <DockLabel>Theme</DockLabel>
            <DockIcon>
              <SunMoon className="h-full w-full text-neutral-700 dark:text-neutral-200" />
            </DockIcon>
          </DockItem>
        </Dock>
      </div>
    </div>
    </>
  );
}
