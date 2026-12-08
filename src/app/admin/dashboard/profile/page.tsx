import { prisma } from "@/lib/prisma";
import { updateProfile } from "../actions/profile";
import {
  User,
  Code2,
  BriefcaseBusiness,
  Mail,
  Image as ImageIcon,
  MapPin,
  Sparkles,
  FileText
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const profile = await prisma.profile.findUnique({
    where: { id: "profile-1" },
  });

  const activeProfile = profile || {
    name: "Mohammad Aariz Khan",
    role: "Computer Science Student · AI/ML & Full-Stack Development",
    bio: "I’m a Computer Science student based in Chennai, India, focused on AI/ML, data science, and full-stack development. I build web applications and AI tools that make complex information easier to understand and use.",
    github: "https://github.com/khanaarizkhan008-spec",
    linkedin: "https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/",
    twitter: "https://x.com/rizz-khan",
    email: "khanaarizkhan008@gmail.com",
    location: "Chennai, Tamil Nadu, India",
    availability: "Open to internships, collaborations, and interesting software projects.",
    resumeUrl: "",
    yearsBuilding: 0,
    projectsShipped: 3,
    hackathonsEntered: 0,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">Settings</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-0.5">Profile &amp; Identity</h1>
        </div>
      </div>

      <form action={updateProfile} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Column: Identity */}
          <div className="space-y-6 p-6 rounded-2xl bg-zinc-900/60 border border-white/10">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white font-bold pb-2 border-b border-white/5 flex items-center gap-2">
              <User size={16} className="text-emerald-400" />
              <span>Identity &amp; Bio</span>
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="input-name" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Full Name
                </label>
                <input 
                  id="input-name"
                  name="name" 
                  defaultValue={activeProfile.name} 
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-role" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Role / Positioning
                </label>
                <input 
                  id="input-role"
                  name="role" 
                  defaultValue={activeProfile.role} 
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-bio" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Bio / About Me Narrative (new lines create paragraphs)
                </label>
                <textarea 
                  id="input-bio"
                  name="bio" 
                  defaultValue={activeProfile.bio} 
                  rows={6}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all resize-y font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-location" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Location
                </label>
                <input 
                  id="input-location"
                  name="location" 
                  defaultValue={activeProfile.location || "Chennai, Tamil Nadu, India"} 
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-availability" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Availability Status Line
                </label>
                <input 
                  id="input-availability"
                  name="availability" 
                  defaultValue={activeProfile.availability || "Open to internships, collaborations, and interesting software projects."} 
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Socials & Links */}
          <div className="space-y-6 p-6 rounded-2xl bg-zinc-900/60 border border-white/10">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white font-bold pb-2 border-b border-white/5 flex items-center gap-2">
              <Mail size={16} className="text-emerald-400" />
              <span>Contact &amp; Social Links</span>
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="input-email" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Primary Contact Email
                </label>
                <input 
                  id="input-email"
                  name="email" 
                  defaultValue={activeProfile.email || "khanaarizkhan008@gmail.com"} 
                  placeholder="khanaarizkhan008@gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-github" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  GitHub Profile URL
                </label>
                <input 
                  id="input-github"
                  name="github" 
                  defaultValue={activeProfile.github || ""} 
                  placeholder="https://github.com/khanaarizkhan008-spec"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-linkedin" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  LinkedIn Profile URL
                </label>
                <input 
                  id="input-linkedin"
                  name="linkedin" 
                  defaultValue={activeProfile.linkedin || ""} 
                  placeholder="https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-twitter" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  X / Twitter Profile URL
                </label>
                <input 
                  id="input-twitter"
                  name="twitter" 
                  defaultValue={activeProfile.twitter || ""} 
                  placeholder="https://x.com/rizz-khan"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="input-resume" className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Resume / CV URL (Optional)
                </label>
                <input 
                  id="input-resume"
                  name="resumeUrl" 
                  defaultValue={activeProfile.resumeUrl || ""} 
                  placeholder="https://... or /resume.pdf"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white outline-none focus:border-emerald-500 transition-all font-mono text-sm"
                />
              </div>
            </div>
          </div>

        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs font-mono uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            Save Profile Settings
          </button>
        </div>
      </form>
    </div>
  );
}
