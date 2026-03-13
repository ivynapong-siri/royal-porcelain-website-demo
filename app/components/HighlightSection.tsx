export default function HighlightSection() {
  return (
    <section
      id="stories"
      className="w-full border-t border-zinc-200 bg-[#141216] py-12 text-white md:py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:px-8">
        <div className="flex flex-col justify-center gap-5">
          <p className="text-xs font-medium tracking-[0.3em] text-zinc-400">
            DESIGN STORIES
          </p>
          <h2 className="text-balance text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
            Crafted with precision, fired with intention.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
            Each piece passes through the hands of skilled artisans, with
            quality checks at every stage—from clay selection and moulding to
            glazing and firing at over 1,300°C. The result: luminous porcelain
            that&apos;s strong enough for hospitality, yet refined enough for
            intimate dining.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-4 text-xs text-zinc-200 md:text-sm">
            <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="text-2xl font-semibold">40+</span>
              <span>Years of porcelain innovation</span>
            </div>
            <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="text-2xl font-semibold">60+</span>
              <span>Countries serving with our tableware</span>
            </div>
          </div>
        </div>
        <div className="flex items-center">
          <div className="w-full rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
            <div className="flex items-center justify-between text-[11px] text-zinc-200">
              <span className="font-medium tracking-[0.2em]">
                MATERIAL &amp; CARE
              </span>
              <span>Firing curve</span>
            </div>
            <div className="mt-6 h-32 rounded-2xl bg-[radial-gradient(circle_at_top,_#f9f6ef,_transparent_60%),linear-gradient(to_bottom,_rgba(24,24,27,0.2),_rgba(24,24,27,0.9))]" />
            <div className="mt-5 grid grid-cols-3 gap-3 text-[11px] text-zinc-200">
              <div className="flex flex-col gap-1">
                <span className="font-medium text-white">Porcelain body</span>
                <span>High kaolin content for lasting whiteness.</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium text-white">
                  Reinforced edges
                </span>
                <span>Enhanced chip resistance for service use.</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium text-white">Glaze technology</span>
                <span>Lead &amp; cadmium free, EU compliant.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

