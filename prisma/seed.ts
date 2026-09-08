import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting genuine seeding...');

  // Seed Admin User
  const adminEmail = process.env.ADMIN_EMAIL || 'khanaarizkhan008@gmail.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'adminpassword123';
  
  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  
  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashedPassword,
    },
  });
  console.log('Admin user seeded.');

  // Seed Initial Profile
  await prisma.profile.upsert({
    where: { id: 'profile-1' },
    update: {
      name: 'Mohammad Aariz Khan',
      role: 'Computer Science Student · AI/ML & Full-Stack Development',
      bio: 'I’m a Computer Science student based in Chennai, India, focused on AI/ML, data science, and full-stack development. I build web applications and AI tools that make complex information easier to understand and use.',
      github: 'https://github.com/khanaarizkhan008-spec',
      linkedin: 'https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/',
      twitter: 'https://x.com/rizz-khan',
      email: 'khanaarizkhan008@gmail.com',
      location: 'Chennai, Tamil Nadu, India',
      availability: 'Open to internships, collaborations, and interesting software projects.',
      resumeUrl: '',
      yearsBuilding: 0,
      projectsShipped: 3,
      hackathonsEntered: 0,
    },
    create: {
      id: 'profile-1',
      name: 'Mohammad Aariz Khan',
      role: 'Computer Science Student · AI/ML & Full-Stack Development',
      bio: 'I’m a Computer Science student based in Chennai, India, focused on AI/ML, data science, and full-stack development. I build web applications and AI tools that make complex information easier to understand and use.',
      github: 'https://github.com/khanaarizkhan008-spec',
      linkedin: 'https://www.linkedin.com/in/mohammad-aariz-khan-s-557566369/',
      twitter: 'https://x.com/rizz-khan',
      email: 'khanaarizkhan008@gmail.com',
      location: 'Chennai, Tamil Nadu, India',
      availability: 'Open to internships, collaborations, and interesting software projects.',
      resumeUrl: '',
      yearsBuilding: 0,
      projectsShipped: 3,
      hackathonsEntered: 0,
    },
  });
  console.log('Profile seeded.');

  // Clear old fabricated records first
  await prisma.project.deleteMany({});
  await prisma.experience.deleteMany({});
  await prisma.certification.deleteMany({});
  await prisma.skill.deleteMany({});
  await prisma.post.deleteMany({});

  // Seed Genuine Skills
  const skills = [
    { name: 'TypeScript', category: 'Language' },
    { name: 'Next.js', category: 'Framework' },
    { name: 'React', category: 'Library' },
    { name: 'JavaScript', category: 'Language' },
    { name: 'REST APIs', category: 'Architecture' },
    { name: 'Git', category: 'Tool' },
    { name: 'Vercel', category: 'Deployment' },
    { name: 'Python', category: 'Language' },
    { name: 'FastAPI', category: 'Backend' },
    { name: 'Express', category: 'Backend' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'SQLite', category: 'Database' },
    { name: 'Groq', category: 'AI' },
    { name: 'OpenRouter', category: 'AI' },
    { name: 'SerpAPI', category: 'AI / Search' },
    { name: 'LangChain', category: 'AI' },
    { name: 'RAG systems', category: 'AI' },
  ];

  for (let i = 0; i < skills.length; i++) {
    await prisma.skill.create({
      data: {
        id: `skill-${i}`,
        ...skills[i],
        order: i,
      },
    });
  }
  console.log('Skills seeded.');

  // Seed Genuine Projects
  const projects = [
    {
      id: 'proj-1',
      title: 'Nyaya',
      description: 'A legal information assistant designed to help people understand where to start when dealing with an Indian legal issue.',
      tags: 'Next.js, FastAPI, Groq, RAG',
      liveUrl: 'https://nyaya-frontend-gules.vercel.app/',
      githubUrl: 'https://github.com/khanaarizkhan008-spec',
      featured: true,
      order: 1,
    },
    {
      id: 'proj-2',
      title: 'FreeVerse AI',
      description: 'A multi-model chat interface that lets users experiment with several free and low-cost AI model providers in one place.',
      tags: 'Next.js, OpenRouter, REST APIs, Render',
      liveUrl: 'https://freeverse-ai.onrender.com/',
      githubUrl: 'https://github.com/khanaarizkhan008-spec',
      featured: true,
      order: 2,
    },
    {
      id: 'proj-3',
      title: 'TruthLens',
      description: 'A fact-checking workflow that combines search results and AI-assisted claim analysis.',
      tags: 'Next.js, React, SerpAPI, Groq API',
      liveUrl: 'https://truth-lens-lyart-kappa.vercel.app/',
      githubUrl: 'https://github.com/khanaarizkhan008-spec',
      featured: true,
      order: 3,
    },
  ];

  for (const proj of projects) {
    await prisma.project.create({
      data: proj,
    });
  }
  console.log('Projects seeded.');

  // Seed Genuine Education
  const educationEntries = [
    {
      id: 'edu-1',
      type: 'education',
      org: 'NxtWave Institute of Advanced Technologies — NIAT',
      role: 'B.Tech — Computer Science, AI/ML and Data Science',
      description: 'Focused on core computer science foundations, AI/ML models, data structures, and practical software engineering.',
      startDate: new Date('2025-08-01'),
      endDate: new Date('2029-06-01'),
      ongoing: true,
      location: 'Chennai, India',
      skills: 'AI/ML, Data Science, Full-Stack Development',
      order: 1,
    },
    {
      id: 'edu-2',
      type: 'education',
      org: 'B.S. Abdur Rahman Crescent Institute of Science and Technology',
      role: 'B.Tech — Computer Science, AI/ML and Data Science',
      description: 'Undergraduate study in Computer Science with specialization in Artificial Intelligence, Machine Learning, and Data Science.',
      startDate: new Date('2025-08-01'),
      endDate: new Date('2029-06-01'),
      ongoing: true,
      location: 'Chennai, India',
      skills: 'Computer Science, AI/ML, Data Science',
      order: 2,
    },
    {
      id: 'edu-3',
      type: 'education',
      org: 'Hosur Public School',
      role: 'Senior Secondary / PUC',
      description: 'Senior secondary education with focus on science and mathematics.',
      startDate: new Date('2023-06-01'),
      endDate: new Date('2025-05-01'),
      ongoing: false,
      location: 'Tamil Nadu, India',
      skills: 'Science, Mathematics',
      order: 3,
    },
  ];

  for (const exp of educationEntries) {
    await prisma.experience.create({
      data: exp,
    });
  }
  console.log('Education seeded.');

  // Seed Certification
  await prisma.certification.create({
    data: {
      id: 'cert-1',
      title: 'AI Tools Workshop',
      issuer: 'United Latino Students Association',
      issueDate: new Date('2025-06-15'),
      credentialUrl: 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997432705',
      order: 1,
    },
  });
  console.log('Certifications seeded.');

  // Seed Genuine Build Notes / Articles
  const posts = [
    {
      id: 'post-1',
      title: 'What I Learned While Building Nyaya',
      slug: 'what-i-learned-building-nyaya',
      excerpt: 'Building a retrieval pipeline for Indian legal information taught me why disclaimer design and strict prompt bounding are just as critical as embedding similarity.',
      content: `# What I Learned While Building Nyaya

Nyaya is a legal information prototype designed to help individuals understand where to begin when dealing with an Indian legal question.

## The Core Challenge
When dealing with legal queries, generic language models tend to hallucinate statutes or present general advice as binding legal counsel. In India's multi-layered legal framework, this creates a major risk of misleading the user.

## Technical Architecture
1. **Frontend**: Next.js App Router for responsive conversational interaction.
2. **Backend**: FastAPI connecting to Groq for low-latency inference.
3. **Retrieval Layer**: Contextual legal information documents scoped to specific procedural pathways.

## Key Learnings
- **Disclaimers must be interactive**: Placing a small disclaimer in the footer is insufficient. The application explicitly frames answers as educational starting points and suggests contacting a qualified advocate for official matters.
- **Context Bounding**: Constraining generation to verified procedural guides drastically reduces hallucinated section numbers.`,
      coverImage: null,
      published: true,
      featured: true,
      createdAt: new Date('2025-07-20'),
    },
    {
      id: 'post-2',
      title: 'Designing Disclaimers for Experimental AI Applications',
      slug: 'designing-disclaimers-ai-tools',
      excerpt: 'Why honest UX caveats and traceable sources build more long-term credibility than claiming autonomous perfection in AI prototypes.',
      content: `# Designing Disclaimers for Experimental AI Applications

As student developers building with LLMs, it is tempting to market prototypes as "autonomous intelligence" or "flawless fact checkers." In practice, acknowledging uncertainty builds far more trust.

## Why Caveats Matter
Whether building a legal assistant like Nyaya or a fact-checking pipeline like TruthLens:
- Language models summarize patterns, not verified ground truth.
- Search snippets can be outdated or contradictory.
- Providing direct source links allows users to verify claims independently.

## Practical Interface Guidelines
1. **Show Source Links Clearly**: Always present where information was retrieved.
2. **Explicit Confidence States**: Signal when an answer is speculative or based on limited search hits.
3. **Transparent Limitations**: State clearly what the tool *cannot* do.`,
      coverImage: null,
      published: true,
      featured: true,
      createdAt: new Date('2025-08-14'),
    },
    {
      id: 'post-3',
      title: 'Orchestrating Multi-Model Providers with FreeVerse AI',
      slug: 'orchestrating-multi-model-providers',
      excerpt: 'Handling differing response schemas, stream payloads, and fluctuating rate limits across budget and open-weights model providers.',
      content: `# Orchestrating Multi-Model Providers with FreeVerse AI

FreeVerse AI started as an experiment to explore different low-cost and open-source model providers in one unified interface.

## The Technical Problem
Different inference providers implement OpenAI-compatible endpoints with subtle variations:
- Differing error codes for rate limits vs context length exceeded.
- Varied streaming chunk formatting.
- Unpredictable model deprecations or cold starts.

## How I Solved It
- Built an abstraction layer in Next.js route handlers that normalizes payload structures.
- Added graceful fallbacks when a specific upstream provider is experiencing downtime.
- Kept the client UI responsive with optimistic state updates.`,
      coverImage: null,
      published: true,
      featured: true,
      createdAt: new Date('2025-09-02'),
    },
  ];

  for (const post of posts) {
    await prisma.post.create({
      data: post,
    });
  }
  console.log('Posts seeded.');

  console.log('Genuine seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
