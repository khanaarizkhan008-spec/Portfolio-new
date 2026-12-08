"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Copy, Check, Mail, User, MessageSquare, MapPin } from "lucide-react";

interface ContactFormProps {
  email?: string;
  location?: string;
}

export default function ContactForm({
  email = "khanaarizkhan008@gmail.com",
  location = "Chennai, Tamil Nadu, India",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !userEmail.trim() || !message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: userEmail, message }),
      });

      const data = await res.json();

      if (res.ok) {
        setIsSuccess(true);
        setName("");
        setUserEmail("");
        setMessage("");
      } else {
        setError(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      setError("Network error. Please try sending a direct email instead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Direct Info & Quick Copy Action */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Get In Touch
            </span>
            <h3 className="text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
              Let&rsquo;s connect
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              I’m currently open to software engineering internships, freelance projects, and interesting collaborations. If you have a problem worth building around, send me a note.
            </p>
          </div>

          {/* Quick Copy Email Box */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-white/10 space-y-2">
            <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Direct Email</p>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-mono text-zinc-800 dark:text-zinc-200 truncate">{email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email address copied to clipboard" : "Copy email address to clipboard"}
                className="px-3 py-1.5 rounded-lg bg-zinc-900/5 dark:bg-white/10 hover:bg-white text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 text-xs font-mono font-medium flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-500" />
                    <span className="text-emerald-500 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Location & Details */}
          <div className="space-y-2.5 pt-1 text-xs text-zinc-600 dark:text-zinc-400 font-mono">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-zinc-600 dark:text-zinc-400 shrink-0" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-zinc-600 dark:text-zinc-400 shrink-0" />
              <span>Direct inquiries &amp; project chats</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Contact Form */}
      <div className="lg:col-span-7">
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 space-y-6">
          
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
              Send a note
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              Leave your details below and I&rsquo;ll get back to you as soon as possible.
            </p>
          </div>

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 size={22} />
              </div>
              <h4 className="text-lg font-bold text-zinc-950 dark:text-white">Message Sent</h4>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 max-w-md mx-auto leading-relaxed">
                Thank you for reaching out. I have received your message and will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="mt-2 px-4 py-2 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-xs font-mono font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs flex items-center gap-2 font-mono">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <User size={13} className="text-emerald-700 dark:text-emerald-400" /> Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Smith"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950/90 border border-zinc-200 dark:border-white/10 text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm shadow-xs focus:outline-none focus:border-emerald-600/60 dark:focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/15 transition-all font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <Mail size={13} className="text-emerald-700 dark:text-emerald-400" /> Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950/90 border border-zinc-200 dark:border-white/10 text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm shadow-xs focus:outline-none focus:border-emerald-600/60 dark:focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/15 transition-all font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <MessageSquare size={13} className="text-emerald-700 dark:text-emerald-400" /> Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about what you're working on, an opportunity, or a question..."
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950/90 border border-zinc-200 dark:border-white/10 text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm shadow-xs focus:outline-none focus:border-emerald-600/60 dark:focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/15 transition-all font-mono resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white dark:border-zinc-950 border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </div>

    </div>
  );
}
