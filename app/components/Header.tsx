export default function Header() {
  return (
    <header className="w-full border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-zinc-900" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-medium tracking-[0.2em] text-zinc-500">
              ROYAL PORCELAIN
            </span>
            <span className="text-sm font-semibold text-zinc-900">
              Fine Tableware
            </span>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-700 md:flex">
          <a href="#collections" className="hover:text-zinc-900">
            Collections
          </a>
          <a href="#stories" className="hover:text-zinc-900">
            Stories
          </a>
          <a href="#about" className="hover:text-zinc-900">
            About
          </a>
          <a href="#contact" className="hover:text-zinc-900">
            Contact
          </a>
        </nav>
        <button className="hidden rounded-full border border-zinc-300 px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-800 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white md:inline-flex">
          FIND A STORE
        </button>
      </div>
    </header>
  );
}

