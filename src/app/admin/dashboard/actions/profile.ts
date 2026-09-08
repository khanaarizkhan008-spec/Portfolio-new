"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateProfile(formData: FormData) {
  const data = {
    name: (formData.get("name") as string) || "Mohammad Aariz Khan",
    role: (formData.get("role") as string) || "Computer Science Student · AI/ML & Full-Stack Development",
    bio: (formData.get("bio") as string) || "",
    profileImage: (formData.get("profileImage") as string) || "",
    github: (formData.get("github") as string) || "",
    linkedin: (formData.get("linkedin") as string) || "",
    twitter: (formData.get("twitter") as string) || "",
    email: (formData.get("email") as string) || "khanaarizkhan008@gmail.com",
    location: (formData.get("location") as string) || "Chennai, Tamil Nadu, India",
    availability: (formData.get("availability") as string) || "Open to internships, collaborations, and interesting software projects.",
    resumeUrl: (formData.get("resumeUrl") as string) || "",
    yearsBuilding: 0,
    projectsShipped: 3,
    hackathonsEntered: 0,
  };

  await prisma.profile.upsert({
    where: { id: "profile-1" },
    update: data,
    create: { ...data, id: "profile-1" },
  });

  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/admin/dashboard/profile");
  redirect("/admin/dashboard/profile");
}
