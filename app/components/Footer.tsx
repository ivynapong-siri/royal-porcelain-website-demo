export default function Footer() {
  return (
    <footer
      id="about"
      className="w-full border-t border-zinc-200 bg-white py-8 text-xs text-zinc-500"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-md">
          <p className="text-[10px] font-medium tracking-[0.25em] text-zinc-400">
            ROYAL PORCELAIN
          </p>
          <p className="mt-2 text-sm text-zinc-700">
            Designed in Thailand, crafted for tables around the world. Royal
            Porcelain brings hospitality-grade durability to everyday home
            rituals.
          </p>
        </div>
        <div className="flex flex-wrap gap-6" id="contact">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-zinc-600">
              CONTACT
            </span>
            <a href="mailto:info@royalporcelain.com" className="hover:text-zinc-700">
              info@royalporcelain.com
            </a>
            <span>+66 (0)2 000 0000</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-zinc-600">
              SOCIAL
            </span>
            <a href="#" className="hover:text-zinc-700">
              Instagram
            </a>
            <a href="#" className="hover:text-zinc-700">
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

