import type { SizeGuide } from "@/lib/size-guides";

type SizeGuideTableProps = {
  guide: SizeGuide;
};

export function SizeGuideTable({ guide }: SizeGuideTableProps) {
  return (
    <section className="grid gap-4">
      <div>
        <h2 className="text-xl font-black uppercase text-bone">{guide.title}</h2>
        <p className="mt-2 text-sm leading-6 text-ash">{guide.description}</p>
      </div>
      <div className="overflow-x-auto border border-white/10">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <caption className="sr-only">{guide.title}</caption>
          <thead className="bg-smoke text-bone">
            <tr>
              {guide.columns.map((column) => (
                <th key={column} scope="col" className="border-b border-white/10 px-4 py-3 font-black uppercase">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {guide.rows.map((row) => (
              <tr key={row.join("-")} className="border-b border-white/10 last:border-b-0">
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th key={`${row.join("-")}-${index}`} scope="row" className="px-4 py-3 font-bold text-bone">
                      {cell}
                    </th>
                  ) : (
                    <td key={`${row.join("-")}-${index}`} className="px-4 py-3 text-ash">
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
