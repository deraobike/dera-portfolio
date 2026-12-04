
export default function PressPage() {
  return (
    <main className="container min-h-screen pt-16 pb-24">
      <div className="flex items-start justify-between mb-16">
  <a href="/" className="name-heading text-xl md:text-3xl tracking-tight text-white">
    Isaac Goodluck Obike
    <span className="text-[var(--muted)]">.</span>
  </a>

  <a
    href="/menu"
    className="text-xs tracking-widest text-white hover:text-[var(--muted)]"
  >
    MENU <span className="text-xl">+</span>
  </a>
      </div>

      <section className="max-w-4xl">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-10">
          In the press
        </h1>

        <a
          href="https://themapshow.substack.com/p/a-gaint-step-into-the-box?r=4y56c&utm_medium=ios"
          target="_blank"
          rel="noopener noreferrer"
          className="group grid grid-cols-[105px_1fr] md:grid-cols-[140px_1fr] gap-4 items-baseline"
        >
          <span className="text-sm text-[var(--muted)]">
            Nov 21, 2022
          </span>

          <div>
            <p className="text-lg text-white font-normal group-hover:text-[var(--muted)] transition-colors">
              A Gaint Step Into The Box
            </p>
            <p className="text-sm text-[var(--muted)] mt-2">
              The Map Show
            </p>
          </div>
        </a>
      </section>
    </main>
  );
}
