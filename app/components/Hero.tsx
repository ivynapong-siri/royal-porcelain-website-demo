export default function Hero() {
  return (
    <section className="w-full bg-[#f7f5f1]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:px-8 md:py-20">
        <div className="flex flex-col justify-center gap-6">
          <p className="text-xs font-medium tracking-[0.3em] text-zinc-500">
            NEW COLLECTION
          </p>
          <h1 className="text-balance text-3xl font-semibold leading-tight text-zinc-900 md:text-4xl lg:text-5xl">
            Timeless porcelain crafted for modern dining rituals.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
            Discover a curated selection of fine porcelain pieces that blend
            contemporary silhouettes with meticulous craftsmanship, designed to
            elevate every table setting from daily moments to grand occasions.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button className="rounded-full bg-zinc-900 px-6 py-2 text-xs font-medium tracking-wide text-white hover:bg-zinc-800">
              EXPLORE COLLECTION
            </button>
            <button className="rounded-full border border-zinc-300 px-6 py-2 text-xs font-medium tracking-wide text-zinc-800 hover:border-zinc-900 hover:bg-white">
              VIEW CATALOGUE
            </button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-zinc-600">
            <div className="flex flex-col">
              <span className="font-semibold text-zinc-900">1979</span>
              <span>Heritage of fine porcelain</span>
            </div>
            <div className="h-10 w-px bg-zinc-300" />
            <div className="flex flex-col">
              <span className="font-semibold text-zinc-900">Lead-free</span>
              <span>Certified food safe glazing</span>
            </div>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="relative h-[260px] w-full max-w-md rounded-[40px] border border-zinc-200 bg-white/80 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] md:h-[320px]">
            <div className="absolute inset-x-10 -top-6 h-10 rounded-full bg-[#e5ded1]" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-medium tracking-[0.25em] text-zinc-500">
                    SIGNATURE SET
                  </span>
                  <span className="text-sm font-semibold text-zinc-900">
                    Royal Classic Dinner Set
                  </span>
                </div>
                <span className="rounded-full bg-zinc-900 px-3 py-1 text-[11px] font-medium tracking-wide text-white">
                  LIMITED
                </span>
              </div>
              <div className="mt-6 flex flex-col gap-4">
                <div className="h-28 rounded-3xl bg-gradient-to-br from-[#f6f2ea] to-[#ddd1bf]" />
                <div className="grid grid-cols-3 gap-3 text-[11px] text-zinc-600">
                  <div className="flex flex-col gap-1 rounded-2xl bg-zinc-50 p-3">
                    <span className="font-medium text-zinc-900">12 pcs</span>
                    <span>Full dinner ensemble</span>
                  </div>
                  <div className="flex flex-col gap-1 rounded-2xl bg-zinc-50 p-3">
                    <span className="font-medium text-zinc-900">Dishwasher</span>
                    <span>Safe & durable glaze</span>
                  </div>
                  <div className="flex flex-col gap-1 rounded-2xl bg-zinc-50 p-3">
                    <span className="font-medium text-zinc-900">Microwave</span>
                    <span>Everyday convenience</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-zinc-700">
                <span>Starting from THB 4,990</span>
                <button className="rounded-full border border-zinc-300 px-4 py-1 text-[11px] font-medium tracking-wide hover:border-zinc-900">
                  VIEW DETAILS
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

