const values = [
  {
    title: "Vision",
    copy: "The mark starts with intent: a clear shape for anyone building a future before it looks possible."
  },
  {
    title: "Youth",
    copy: "VYRN keeps the voltage of first moves, late nights, and the refusal to dress like the room already won."
  },
  {
    title: "Rebellion",
    copy: "Not noise for noise. A controlled break from soft defaults, printed in black, bone, and steel."
  },
  {
    title: "New",
    copy: "Every drop should feel like a reset: sharper silhouettes, cleaner signals, and space for the next version."
  }
];

export default function BrandPage() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="vyrn-container">
        <div className="max-w-4xl">
          <p className="text-xs font-black uppercase text-steel">Brand code</p>
          <h1 className="mt-4 text-4xl font-black uppercase text-bone sm:text-6xl">Vision. Youth. Rebellion. New.</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-ash">
            VYRN is a streetwear signal for people becoming harder to ignore. The first collection uses stark contrast,
            metallic language, and disciplined spacing to turn a simple uniform into a statement of intent.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <article key={value.title} className="grid min-h-64 content-between border border-white/10 bg-smoke p-5">
              <h2 className="text-2xl font-black uppercase text-bone">{value.title}</h2>
              <p className="mt-8 text-sm leading-6 text-ash">{value.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
