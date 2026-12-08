"use client";

import { useEffect, useState } from "react";
import { ArrowRight, FileText, MapPin, Sparkles } from "lucide-react";
import GlyphPortal from "@/components/ui/glyph-portal";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";

export default function PortalHero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      data-portal-hero
      className="relative w-full"
      style={{ containerType: "inline-size" }}
    >
      <style>{`
        [data-portal-hero] [data-gp-caption] {
          inset: calc(var(--gp-word-bottom, 50%) + 82px) 24px auto;
          justify-content: center;
        }
        [data-portal-hero] [data-gp-hint] {
          display: none;
        }
        [data-portal-hero] [data-gp-enter] {
          min-height: 44px;
          padding: 0 20px;
          gap: 24px;
          background: #142b22;
          border: 1px solid rgba(52, 211, 153, 0.28);
          border-radius: 10px;
          color: #fbfbfa;
          font-size: 13px;
          font-weight: 500;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
          transition: background 0.18s, border-color 0.18s, box-shadow 0.18s;
        }
        [data-portal-hero] [data-gp-enter]:hover {
          background: #1b3b2f;
          border-color: rgba(52, 211, 153, 0.5);
          box-shadow: 0 4px 14px rgba(11, 59, 42, 0.45);
        }
        [data-portal-hero] [data-gp-enter]:focus-visible {
          outline: 2px solid #34d399;
          outline-offset: 4px;
        }
        [data-portal-hero] [data-gp-touch-picker] {
          top: auto;
          bottom: 18px;
          left: 50%;
        }
        [data-portal-hero] [data-gp-select] {
          border-color: rgba(0, 0, 0, 0.12);
          border-radius: 8px;
          font-size: 12px;
          color: #52525b;
          background: #ffffff;
        }
        .dark [data-portal-hero] [data-gp-select] {
          border-color: rgba(255, 255, 255, 0.14);
          color: #d4d4d8;
          background: #18181b;
        }
        [data-portal-eyebrow] {
          position: absolute;
          inset: auto 24px calc(100% - var(--gp-word-top, 35%) + 28px);
          margin: 0;
          text-align: center;
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 12px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0b3b2a;
        }
        .dark [data-portal-eyebrow] {
          color: #34d399;
        }
        [data-portal-support] {
          position: absolute;
          inset: calc(var(--gp-word-bottom, 50%) + 30px) 24px auto;
          margin: 0;
          text-align: center;
          font-family: var(--font-geist-sans), sans-serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.5;
          color: #52525b;
        }
        .dark [data-portal-support] {
          color: #a1a1aa;
        }
        [data-portal-scroll] {
          position: absolute;
          inset: auto 24px 6.5%;
          text-align: center;
          color: #71717a;
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.04em;
        }
        @media (any-pointer: coarse) {
          [data-portal-scroll] {
            bottom: 13%;
          }
        }
        @container (max-width: 450px) {
          [data-portal-eyebrow] {
            font-size: 10px;
            letter-spacing: 0.08em;
          }
          [data-portal-support] {
            font-size: 14px;
          }
          [data-portal-hero] [data-gp-caption] {
            top: calc(var(--gp-word-bottom, 50%) + 76px);
          }
        }
        @container (max-height: 479px) {
          [data-portal-support] {
            top: calc(var(--gp-word-bottom, 50%) + 16px);
          }
          [data-portal-hero] [data-gp-caption] {
            top: calc(var(--gp-word-bottom, 50%) + 60px);
          }
          [data-portal-scroll] {
            display: none;
          }
        }
        [data-portal-hero] [data-gp-content] {
          padding: 6rem clamp(1.25rem, 5cqw, 5rem) 6rem;
          font-family: var(--font-geist-sans), sans-serif;
        }
        [data-portal-copy] {
          display: flex;
          width: min(100%, 72rem);
          margin: auto;
          flex-direction: column;
          align-items: flex-start;
          gap: clamp(2rem, 5svh, 3.25rem);
        }
        [data-portal-copy] h2 {
          max-width: 48rem;
          margin: 0;
          color: #fbfbfa;
          font-size: clamp(1.75rem, 1.1rem + 2.2cqw, 2.5rem);
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -0.025em;
          text-wrap: balance;
        }
        [data-portal-features] {
          display: grid;
          width: 100%;
          grid-template-columns: 1fr;
          gap: 1.75rem;
        }
        [data-portal-feature] {
          border-top: 1px solid rgba(251, 251, 250, 0.22);
          padding-top: 1.1rem;
        }
        [data-portal-feature] h3 {
          margin: 0;
          color: #fbfbfa;
          font-size: 1.125rem;
          font-weight: 500;
          line-height: 1.25;
        }
        [data-portal-feature] p {
          margin: 0.55rem 0 0;
          color: rgba(251, 251, 250, 0.82);
          font-size: 0.9375rem;
          line-height: 1.6;
        }
        [data-portal-no] {
          display: inline-block;
          margin-right: 0.7rem;
          color: rgba(251, 251, 250, 0.72);
          font: 500 0.75rem var(--font-geist-mono), ui-monospace, monospace;
          letter-spacing: 0.08em;
          transform: translateY(-0.1em);
        }
        @container (min-width: 768px) {
          [data-portal-features] {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 3rem;
          }
        }
      `}</style>

      <GlyphPortal
        word="AARIZ"
        scrollLength={isMobile ? 1.25 : 2.2}
        interactive={true}
        annotations={false}
        fontFamily='"Arial Black", "Arial", sans-serif'
        fontWeight={900}
        enterLabel="Step inside"
        style={{
          "--gp-paper": "var(--background)",
          "--gp-ink": "var(--foreground)",
          "--gp-field": "#0b3b2a",
          "--gp-foreground": "#fbfbfa",
        }}
        front={
          <>
            <p data-portal-eyebrow>
              Computer Science Student · AI/ML · Full-Stack
            </p>
            <p data-portal-support>
              Building practical software around complicated problems.
            </p>
            <span data-portal-scroll>
              Hover any letter, then scroll to step inside ↓
            </span>
          </>
        }
      >
        <div data-portal-copy>
          <div className="space-y-4">
            <div className="inline-flex flex-wrap items-center gap-4 text-xs font-mono text-emerald-200/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-emerald-300" />
                Chennai, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={13} className="text-emerald-300" />
                Open to internships &amp; collaborations
              </span>
            </div>
            <h2>
              I’m Mohammad Aariz Khan — building AI tools and full-stack web
              applications that make complex information easier to use.
            </h2>
          </div>

          <div data-portal-features>
            <div data-portal-feature>
              <h3>
                <span data-portal-no>01</span>AI/ML &amp; RAG Systems
              </h3>
              <p>
                Designing grounded retrieval pipelines, multi-model adapters,
                and transparent AI interfaces with clear guardrails.
              </p>
            </div>
            <div data-portal-feature>
              <h3>
                <span data-portal-no>02</span>Full-Stack Engineering
              </h3>
              <p>
                Shipping responsive TypeScript, Next.js, React, and FastAPI
                applications from working prototype to production.
              </p>
            </div>
            <div data-portal-feature>
              <h3>
                <span data-portal-no>03</span>Practical Prototypes
              </h3>
              <p>
                Focusing on real-world workflows, honest UX caveats, and
                documenting what works and what breaks.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 w-full pt-2">
            <a
              href="#work"
              className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition-colors shadow-sm"
            >
              <span>View my work</span>
              <ArrowRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs tracking-wider uppercase border border-white/20 transition-colors flex items-center gap-2"
            >
              <LinkedinIcon size={14} />
              <span>Connect on LinkedIn</span>
            </a>

            <a
              href="mailto:khanaarizkhan008@gmail.com?subject=Resume%20Request%20-%20Mohammad%20Aariz%20Khan"
              className="px-4 py-3 rounded-xl bg-black/20 hover:bg-black/30 text-emerald-100 hover:text-white font-mono text-xs tracking-wider uppercase border border-white/15 transition-colors flex items-center gap-2"
            >
              <FileText size={14} />
              <span>Download resume</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-auto">
              <a
                href="https://github.com/khanaarizkhan008-spec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="p-2.5 rounded-xl bg-black/20 text-emerald-100 hover:text-white border border-white/15 hover:border-white/35 transition-all"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="p-2.5 rounded-xl bg-black/20 text-emerald-100 hover:text-white border border-white/15 hover:border-white/35 transition-all"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href="https://x.com/rizz-khan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X Profile"
                title="Twitter / X"
                className="p-2.5 rounded-xl bg-black/20 text-emerald-100 hover:text-white border border-white/15 hover:border-white/35 transition-all"
              >
                <TwitterIcon size={16} />
              </a>
            </div>
          </div>
        </div>
      </GlyphPortal>
    </div>
  );
}
