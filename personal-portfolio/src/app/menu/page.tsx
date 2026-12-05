
export default function MenuPage() {

const sections = [
  { title: "Bio", href: "/" },
  { title: "Career", href: "/career" },
  { title: "Investing", href: "#" },
  { title: "In the press", href: "/press" },
  
];


  return (
    <main className="container min-h-screen pt-16 pb-20">
     <div className="flex items-start justify-between mb-16">
  <a href="/" className="name-heading text-xl md:text-3xl tracking-tight text-white">
    Isaac Goodluck Obike
    <span className="text-[var(--muted)]">.</span>
  </a>

  <a
    href="/"
    className="text-xs tracking-widest text-white hover:text-[var(--muted)]"
  >
    CLOSE <span className="text-xl">×</span>
  </a>
</div>

      <nav className="max-w-3xl space-y-7">
        {sections.map((section) => (
         <a
  key={section.href}
  href={section.href}
  target={section.href.startsWith("https://") ? "_blank" : undefined}
  rel={section.href.startsWith("https://") ? "noopener noreferrer" : undefined}
  className="block text-3xl md:text-5xl font-normal tracking-tight text-white hover:text-[var(--muted)] transition-colors"
>
            {section.title}
          </a>
        ))}
      </nav>
      
<div className="mt-16 border-t border-white/20 pt-8 space-y-4">
  <a
    href="https://substack.com/@iyzeek?r=4y56c&utm_medium=ios&utm_source=stories&shareImageVariant=light"
    target="_blank"
    rel="noopener noreferrer"
    className="block text-xl md:text-2xl font-normal tracking-tight text-white hover:text-[var(--muted)] transition-colors"
  >
    Writings ↗
  </a>

  <a
    href="mailto:isaacgoodluckobike@gmail.com"
    className="block text-xl md:text-2xl font-normal tracking-tight text-white hover:text-[var(--muted)] transition-colors"
  >
    Reach me ↗
  </a>
</div>

    </main>
  );
}
