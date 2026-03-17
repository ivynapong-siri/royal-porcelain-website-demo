import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Retail", href: "#" },
  { label: "Hospitality", href: "/hospitality" },
  { label: "Private Labels", href: "/private-labels" },
  { label: "Inspiration", href: "/inspirations" },
  { label: "Downloads", href: "#" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-beige">
      <div className="mx-auto max-w-[1366px] px-[74px] py-[73px]">
        <div className="bg-porcelain px-[78px] py-[107px]">
          <div className="flex items-end gap-[64px]">
            <div className="flex w-[309px] shrink-0 flex-col justify-between gap-[204px]">
              <Image
                src="/images/logo-dark.png"
                alt="Royal Porcelain"
                width={182}
                height={59}
                className="object-contain"
              />
              <div className="flex items-center gap-[22px]">
                <a href="#" aria-label="LinkedIn" className="flex items-center justify-center size-[35px] rounded-full border border-charcoal/30 hover:opacity-70 transition-opacity">
                  <svg width="14" height="13" viewBox="0 0 14 13" fill="none">
                    <path d="M3.1 13H.3V4.3h2.8V13zM1.7 3.1C.8 3.1 0 2.3 0 1.4S.7 0 1.7 0s1.7.7 1.7 1.6c0 .9-.8 1.5-1.7 1.5zM14 13h-2.8V8.7c0-1-.02-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.2V13H5.4V4.3h2.7v1.2h.04c.38-.7 1.3-1.4 2.7-1.4 2.9 0 3.4 1.9 3.4 4.4V13z" fill="#1a1a1a" />
                  </svg>
                </a>
                <a href="#" aria-label="Facebook" className="flex items-center justify-center size-[35px] rounded-full border border-charcoal/30 hover:opacity-70 transition-opacity">
                  <svg width="8" height="15" viewBox="0 0 8 15" fill="none">
                    <path d="M5.1 15V8.2H7.3l.3-2.5H5.1V4c0-.7.2-1.2 1.2-1.2H7.7V.5C7.4.5 6.6.4 5.7.4 3.8.4 2.5 1.6 2.5 3.7v1.9H.3v2.5h2.2V15h2.6z" fill="#1a1a1a" />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram" className="flex items-center justify-center size-[35px] rounded-full border border-charcoal/30 hover:opacity-70 transition-opacity">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x=".5" y=".5" width="13" height="13" rx="3.5" stroke="#1a1a1a" />
                    <circle cx="7" cy="7" r="3" stroke="#1a1a1a" />
                    <circle cx="10.5" cy="3.5" r=".8" fill="#1a1a1a" />
                  </svg>
                </a>
              </div>
            </div>

            <nav className="flex flex-col gap-[20px]">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[16px] font-light leading-normal text-charcoal opacity-40 transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex w-[189px] flex-col gap-[94px]">
              <div className="flex flex-col gap-[27px]">
                <div className="flex flex-col gap-[10px]">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M17.9 13.8l-3.6-1.5a1 1 0 0 0-1 .2l-1.6 1.6a1 1 0 0 1-1.1.2A11.4 11.4 0 0 1 5.7 9.4a1 1 0 0 1 .2-1.1l1.6-1.6a1 1 0 0 0 .2-1L6.2 2.1a1 1 0 0 0-1-.7H2.6A1 1 0 0 0 1.6 3 16.5 16.5 0 0 0 17 18.4a1 1 0 0 0 1.6-1v-2.6a1 1 0 0 0-.7-1z" stroke="#1a1a1a" strokeWidth="1" fill="none" />
                  </svg>
                  <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-40">
                    +66 22 53 6823 38
                  </p>
                </div>
                <div className="flex flex-col gap-[10px]">
                  <svg width="24" height="17" viewBox="0 0 24 17" fill="none">
                    <rect x=".5" y=".5" width="23" height="16" rx="2" stroke="#1a1a1a" fill="none" />
                    <path d="M1 1l11 8L23 1" stroke="#1a1a1a" fill="none" />
                  </svg>
                  <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-40">
                    info@royalporcelain.co.th
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-[16px]">
                <a href="#" className="text-[16px] font-light leading-[24px] text-charcoal opacity-40 hover:opacity-70 transition-opacity">
                  Privacy Policy
                </a>
                <a href="#" className="text-[16px] font-light leading-[24px] text-charcoal opacity-40 hover:opacity-70 transition-opacity">
                  Terms &amp; Conditions
                </a>
              </div>
            </div>

            <div className="flex w-[258px] flex-col gap-[81px]">
              <div className="flex flex-col gap-[26px]">
                <div className="flex flex-col gap-[12px]">
                  <h3 className="text-[24px] font-extralight leading-[32px] text-charcoal">
                    Newsletter
                  </h3>
                  <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-50">
                    Occasionally, reflections on porcelain, craft, and the
                    moments shaped around the table.
                  </p>
                </div>
                <form className="flex flex-col gap-[15px]">
                  <div className="flex items-center justify-between">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="text-[14px] font-light leading-[18px] text-charcoal opacity-40 bg-transparent outline-none w-full placeholder:text-charcoal placeholder:opacity-40"
                    />
                    <button type="submit" aria-label="Subscribe" className="cursor-pointer">
                      <svg width="22" height="2" viewBox="0 0 22 2" fill="none">
                        <line x1="0" y1="1" x2="22" y2="1" stroke="#1a1a1a" strokeWidth="0.5" />
                        <line x1="15" y1="0" x2="22" y2="1" stroke="#1a1a1a" strokeWidth="0.5" />
                      </svg>
                    </button>
                  </div>
                  <div className="h-px w-full bg-charcoal opacity-40" />
                </form>
              </div>
              <p className="text-right text-[14px] font-extralight leading-[18px] text-charcoal">
                &copy;2026 Royal Porcelain.
                <br />
                All right reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
