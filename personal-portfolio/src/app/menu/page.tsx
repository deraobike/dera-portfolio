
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
            className="block text-3xl md:text-5xl font-normal tracking-tight text-white hover:text-[var(--muted)] transition-colors"
          >
            {section.title}
          </a>
        ))}
      </nav>
    </main>
  );
}
