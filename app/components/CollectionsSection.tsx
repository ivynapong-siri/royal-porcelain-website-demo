const collections = [
  {
    id: 1,
    name: "Imperial White",
    description: "Minimalist white porcelain with subtle relief details.",
    tag: "Everyday essentials",
  },
  {
    id: 2,
    name: "Gilded Edge",
    description: "Hand-finished 24K gold rims for ceremonial occasions.",
    tag: "Signature luxury",
  },
  {
    id: 3,
    name: "Celadon Mist",
    description: "Soft green glaze inspired by Southeast Asian heritage.",
    tag: "Design collaboration",
  },
];

export default function CollectionsSection() {
  return (
    <section
      id="collections"
      className="w-full border-t border-zinc-200 bg-white py-12 md:py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.3em] text-zinc-500">
              COLLECTIONS
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl">
              A collection for every table narrative.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
              From understated everyday pieces to gilded statement sets, each
              collection is designed to layer harmoniously and adapt to your
              personal rituals.
            </p>
          </div>
          <button className="self-start rounded-full border border-zinc-300 px-5 py-2 text-xs font-medium tracking-wide text-zinc-800 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white">
            VIEW ALL COLLECTIONS
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {collections.map((collection) => (
            <article
              key={collection.id}
              className="group flex flex-col justify-between rounded-3xl border border-zinc-200 bg-zinc-50 p-4 transition hover:-translate-y-1 hover:border-zinc-900 hover:bg-white md:p-5"
            >
              <div className="mb-4 h-32 rounded-2xl bg-gradient-to-br from-[#f6f2ea] to-[#ddd1bf] md:h-40" />
              <div className="flex flex-1 flex-col justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-medium tracking-[0.25em] text-zinc-500">
                    {collection.tag.toUpperCase()}
                  </span>
                  <h3 className="text-sm font-semibold text-zinc-900 md:text-base">
                    {collection.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-600 md:text-sm">
                    {collection.description}
                  </p>
                </div>
                <button className="mt-1 self-start text-xs font-medium text-zinc-900 underline-offset-4 hover:underline">
                  Explore details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

