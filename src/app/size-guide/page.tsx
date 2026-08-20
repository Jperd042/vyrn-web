import { SizeGuideTable } from "@/components/size-guide-table";
import { sizeGuideNotes, sizeGuides } from "@/lib/size-guides";

export default function SizeGuidePage() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="vyrn-container">
        <div className="grid gap-4">
          <p className="text-xs font-black uppercase text-steel">Measurements</p>
          <h1 className="text-4xl font-black uppercase text-bone sm:text-6xl">Size Guide</h1>
          <p className="max-w-2xl text-sm leading-6 text-ash">
            Compare your favorite garment flat on a table, then choose the closest VYRN fit.
          </p>
        </div>

        <div className="mt-10 grid gap-10">
          {sizeGuides.map((guide) => (
            <SizeGuideTable key={guide.title} guide={guide} />
          ))}
        </div>

        <section className="mt-10 border border-white/10 bg-smoke p-5 sm:p-6">
          <h2 className="text-sm font-black uppercase text-bone">Notes</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-ash">
            {sizeGuideNotes.map((note) => (
              <li key={note} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-steel" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
