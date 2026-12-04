
"use client";

import { motion } from "framer-motion";


const profile = {
  name: "Isaac Goodluck Obike",
  introduction: `Nigerian technologist, entrepreneur and innovator. Career spans systems and cyber security, hardware tinkering, software development, technology leadership, and venture creation.

Founded Tribe Group in 2024, Partnered in building Labeld in 2025 and served as its Chief of Creative and Public Relations Officer. While continuing to work on independent technology projects, Isaac now serves at the Nigerian Air Force Cyber Operations.`,
  location: "Nigeria",
  email: "YOUR_EMAIL_ADDRESS",
};


const projects = [
  {
    number: "01",
    name: "Project One",
    description: "A short description of something you've built.",
    category: "Technology",
    year: "2026",
  },
  {
    number: "02",
    name: "Project Two",
    description: "A short description of another project.",
    category: "Business",
    year: "2026",
  },
  {
    number: "03",
    name: "Project Three",
    description: "A short description of your creative work.",
    category: "Creative",
    year: "2025",
  },
];

export default function Home() {
  return (
    <main className="relative">
 <a
  href="/menu"
  aria-label="Open menu"
  className="fixed top-8 right-10 z-50 flex items-center gap-1.5 text-xs tracking-widest text-white hover:text-[var(--muted)] transition-colors">
  MENU <span className="text-xl font-light">+</span>
</a>

      <section className="container pt-16 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

      <h1 className="name-heading text-xl md:text-3xl tracking-tight leading-tight max-w-4xl">
  {profile.name}
  <span className="text-[var(--muted)]">.</span>
</h1>

          <div className="mt-8 max-w-3xl space-y-6 text-lg leading-8 text-[var(--muted)]">
  {profile.introduction.split("\n\n").map((paragraph, index) => (
    <p key={index}>{paragraph}</p>
  ))}
</div>
        </motion.div>
      </section>

<section id="writing" className="container mt-4 pt-4 pb-20">
  <div className="flex items-center justify-between mb-10">
    <h2 className="text-xl md:text-2xl font-semibold tracking-wide text-white">
  Recently
</h2>
  </div>

  <div className="space-y-7">
    {[
  {
    date: "Nov 8",
    title: "The Familiar Monster",
    link: "https://chidera.svbtle.com/the-familiar-monster",
  },
  {
    date: "May 3",
    title: "Theory of Lack",
    link: "https://chidera.svbtle.com/theory-of-lack",
  },
  {
    date: "Jun 3",
    title: "Yoke of Perfectionism",
    link: "https://chidera.svbtle.com/yoke-of-perfectionism",
  },
  
].map((item) => (
      <a
  key={item.title}
  href={item.link}
  target="_blank"
  rel="noopener noreferrer"
        className="group grid grid-cols-[75px_1fr] md:grid-cols-[110px_1fr] items-baseline gap-4"
      >
       <span className="text-sm text-[var(--muted)] font-normal">
  {item.date}
</span>

<span className="text-lg text-white font-normal">
  {item.title}
</span>
      </a>
    ))}
  </div>
</section>
    </main>
  );
}
