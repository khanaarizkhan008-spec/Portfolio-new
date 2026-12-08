import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import NoiseOverlay from "@/components/NoiseOverlay";
import ScrollProgressBar from "@/components/ScrollProgressBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammad Aariz Khan — AI/ML and Full-Stack Developer",
  description: "Computer Science student based in Chennai building practical AI/ML tools and full-stack applications with Next.js, React, Python, and modern AI APIs.",
  openGraph: {
    title: "Mohammad Aariz Khan — AI/ML and Full-Stack Developer",
    description: "Computer Science student based in Chennai building practical AI/ML tools and full-stack applications with Next.js, React, Python, and modern AI APIs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link id="theme-favicon" rel="icon" href="/icon-light.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark";if(d){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}var f=document.getElementById("theme-favicon");if(f){f.setAttribute("href",d?"/icon-dark.svg":"/icon-light.svg");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-950 dark:selection:text-white">
        <NoiseOverlay />
        <ScrollProgressBar />
        <NavBar />
        <div className="flex-1">
          {children}
        </div>
      </body>
    </html>
  );
}
