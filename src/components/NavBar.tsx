"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";

export default function NavBar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isAdmin) return null;

  const navItems = [
    { name: "Home", href: "/", isActive: pathname === "/" },
    { name: "Work", href: "/projects", isActive: pathname.startsWith("/projects") },
    { name: "About", href: "/about", isActive: pathname === "/about" },
    { name: "How I Work", href: "/how-i-work", isActive: pathname === "/how-i-work" },
    { name: "Education", href: "/experience", isActive: pathname === "/experience" },
    { name: "Toolbox", href: "/skills", isActive: pathname === "/skills" },
    { name: "Notes", href: "/blog", isActive: pathname.startsWith("/blog") },
    { name: "Contact", href: "/contact", isActive: pathname === "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#09090b]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/50 py-2.5"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-[1250px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-white hover:text-emerald-400 transition-colors shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 group-hover:text-white">
            Mohammad Aariz Khan
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          <div className="flex items-center gap-0.5 px-2 py-1 rounded-full bg-zinc-900/90 border border-white/10 backdrop-blur-md">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 whitespace-nowrap ${
                  item.isActive
                    ? "bg-white text-zinc-950 font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-white/10 mx-2" />

          {/* Social Quick Links */}
          <div className="flex items-center gap-1">
            <a
              href="https://github.com/khanaarizkhan008-spec"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile - khanaarizkhan008-spec"
              title="GitHub Profile"
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile - Mohammad Aariz Khan"
              title="LinkedIn Profile"
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <LinkedinIcon size={15} />
            </a>
            <a
              href="https://x.com/rizz-khan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter Profile - @rizz-khan"
              title="X Profile"
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <TwitterIcon size={15} />
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-6 bg-[#0c0f14]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl space-y-4">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                  item.isActive
                    ? "bg-white text-zinc-950 font-semibold"
                    : "text-zinc-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <span>{item.name}</span>
                {item.isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between px-2">
            <span className="text-xs font-mono text-zinc-400">Social Links</span>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/khanaarizkhan008-spec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="https://x.com/rizz-khan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X Profile"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <TwitterIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
