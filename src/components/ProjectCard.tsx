"use client";

import React, { useState } from "react";
import { ExternalLink, BookOpen, AlertCircle, X, CheckCircle, Cpu, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { motion, AnimatePresence } from "framer-motion";

export interface ProjectData {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  role: string;
  technicalChallenge: string;
  learnings?: string;
  technologies: string[];
  status: string;
  liveUrl: string;
  githubUrl?: string;
  disclaimer?: string;
  previewGradient?: string;
}

export default function ProjectCard({ project }: { project: ProjectData }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <article className="group relative rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl">
        
        {/* Card Header & Visual Preview */}
        <div className="p-6 sm:p-7 space-y-5">
          
          {/* Top Status & Live Badge */}
          <div className="flex items-center justify-between gap-3 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {project.status}
            </span>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Source code for ${project.title}`}
                  className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900/10 dark:hover:bg-white/10 transition-colors"
                >
                  <GithubIcon size={15} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo for ${project.title}`}
                  className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900/10 dark:hover:bg-white/10 transition-colors"
                >
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>

          {/* Project Title & Short Purpose */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-zinc-950 dark:text-white tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Key Details Snapshot */}
          <div className="space-y-3 pt-2 text-xs border-t border-zinc-200/70 dark:border-white/5">
            <div>
              <span className="font-mono text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block mb-0.5">My Role / Contribution:</span>
              <p className="text-zinc-800 dark:text-zinc-200">{project.role}</p>
            </div>
            <div>
              <span className="font-mono text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 uppercase tracking-wider block mb-0.5">Technical Challenge:</span>
              <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{project.technicalChallenge}</p>
            </div>
          </div>

          {/* Disclaimer if present */}
          {project.disclaimer && (
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-white/10 text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
              <AlertCircle size={14} className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-snug">{project.disclaimer}</span>
            </div>
          )}

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

        </div>

        {/* Card Footer Actions */}
        <div className="p-6 pt-0 sm:p-7 sm:pt-0 flex items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Live Prototype</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="py-2.5 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-zinc-200 dark:border-white/10"
          >
            <BookOpen size={14} />
            <span>Case Study</span>
          </button>
        </div>

      </article>

      {/* Detailed Case Study Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`modal-title-${project.id}`}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/15 p-6 sm:p-8 shadow-2xl space-y-6 z-10"
            >
              
              {/* Top Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-white/10">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                    Project Case Study
                  </span>
                  <h2 id={`modal-title-${project.id}`} className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white mt-1">
                    {project.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Detailed Content */}
              <div className="space-y-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 mb-1">
                    Overview &amp; Purpose
                  </h4>
                  <p className="text-zinc-800 dark:text-zinc-200">
                    {project.detailedDescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 mb-1">
                    My Contribution
                  </h4>
                  <p className="text-zinc-800 dark:text-zinc-200">
                    {project.role}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 mb-1">
                    Key Technical Challenge &amp; Architecture
                  </h4>
                  <p className="text-zinc-800 dark:text-zinc-200">
                    {project.technicalChallenge}
                  </p>
                </div>

                {project.learnings && (
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 mb-1">
                      What I Learned &amp; Future Iterations
                    </h4>
                    <p className="text-zinc-800 dark:text-zinc-200">
                      {project.learnings}
                    </p>
                  </div>
                )}

                {project.disclaimer && (
                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-700 dark:text-zinc-300 space-y-1">
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                      <AlertCircle size={14} /> Notice &amp; Limitations
                    </span>
                    <p>{project.disclaimer}</p>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-800 dark:text-zinc-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Live Prototype</span>
                  <ExternalLink size={14} />
                </a>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </>
  );
}
