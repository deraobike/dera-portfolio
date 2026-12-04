
export default function CareerPage() {
  const timeline = [
    {
      date: "2026",
      description:
        "Based in Nigeria, working with the Nigeria Air Force, while building and operating his own computing security infrastructure.",
    },
    {
  date: "June 2025",
  description: (
    <>
      Led functions in{" "}
      <a
        href="https://www.labeld.app"
        target="_blank"
        rel="noopener noreferrer"
        style={{

    textDecoration: "underline",

    textDecorationColor: "white",

    textUnderlineOffset: "5px",

  }}
        >
        Labeld
      </a>
      {" & "}
      <a
        href="https://studio.labeld.app"
        target="_blank"
        rel="noopener noreferrer"
        style={{
        textDecoration: "underline",
        textDecorationColor: "white",
        textUnderlineOffset: "5px",

  }}
>
        Labeld Studio
      </a>
      .
    </>
  ),
},
    {
      date: "2025",
      description:
        "Worked on cybercrime, theft & anti-money laundering at the Nigeria Police Force CID.",
    },
    {
      date: "2024",
      description: "Created Tribe and launched its early subsidiary.",
    },
    {
      date: "2023–2026",
      description:
        "Studied Mechanical Engineering at Bells University of Technology and Cyber Security at Baze University.",
    },
    {
      date: "2021",
      description: "Starred in his first ever tv-show.",
    },
    {
      date: "2015–2021",
      description:
        "Built his music career, from church choir and studio sessions to winning Young Star of the Year at the Xega Awards, releasing an EP, and writing/producing for other artists.",
    },
    {
      date: "2013",
      description:
        "Gained first computer experience at home, learning hardware basics, typing, and basic data processing.",
    },
  ];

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

      <article className="max-w-4xl space-y-16">

        <section>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-6">
            From microphone to a career in technology
          </h1>

          <div className="space-y-5 text-base md:text-lg leading-8 text-[var(--muted)]">
            <p>
              Isaac Goodluck Obike first gained hands-on experience with a computer around 2013. A few years later, he was making music; hardcore rap before starting in the church choir in 2015 and moving into professional studio music. The following year, Goodluck won the Young Star of the Year Award at the Xega Awards. From 2018-2021, he put released his first EP and worked as a song-writer and producer to artists like Shorae, Zichy, Victony, Stonia and Kayode before moving into acting later in 2021 and appearing in the popular teen series Best Friends in the World.
            </p>

            <p>
              Around that same period, he began studying Mechanical Engineering at Bells University of Technology, building his first website on WordPress during his first year. He later continued at Baze University studying Cyber Security. As his interest in technology grew stronger than music, he stepped away from music to pursue a career in tech.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-6">
            Isaac Goodluck Obike and Building
          </h2>

          <div className="space-y-5 text-base md:text-lg leading-8 text-[var(--muted)]">
            <p>
  In 2024, Isaac Goodluck Obike founded{" "}
  <a href="https://www.instagram.com/tribeonlyy" target="_blank" rel="noopener noreferrer"   style={{

    textDecoration: "underline",

    textDecorationColor: "white",

    textUnderlineOffset: "5px",

  }}

>

    Tribe Group
  </a>
  . In November that year, Tribe Group launched its first subsidiary,{" "}
  <a href="https://www.instagram.com/tribe_foods" target="_blank" rel="noopener noreferrer" style={{

    textDecoration: "underline",

    textDecorationColor: "white",

    textUnderlineOffset: "5px",

  }}

>

    Tribe Foods
  </a>
  , with a partner to serve Abuja university students with affordable meal plans. Later, in 2025, he partnered with friends to build{" "}
  <a href="https://www.labeld.app" target="_blank" rel="noopener noreferrer" style={{

    textDecoration: "underline",

    textDecorationColor: "white",

    textUnderlineOffset: "5px",

  }}

>
    Labeld
  </a>
  , launching publicly in July 2025 with infrastructure for fashion businesses and events across Africa.
</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-8">
            Technology and career timeline
          </h2>

          <div className="space-y-7">
            {timeline.map((item) => (
              <div
                key={item.date}
                className="grid grid-cols-[105px_1fr] md:grid-cols-[140px_1fr] gap-4"
              >
                <span className="text-sm md:text-base text-white font-medium">
                  {item.date}
                </span>

                <p className="text-sm md:text-base leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

      </article>
    </main>
  );
}
