"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { useWishlist } from "../context/WishlistContext";

const DARK_HEADER_ROUTES = ["/wishlist"];

const navLinks = [
  { label: "Home", href: "/", hasSubmenu: false },
  { label: "Hospitality", href: "/hospitality", hasSubmenu: true },
  { label: "Retail", href: "/hospitality/coming-soon", hasSubmenu: false },
  { label: "Private labels", href: "/private-labels", hasSubmenu: false },
  { label: "About us", href: "/about", hasSubmenu: false },
  { label: "Inspirations", href: "/inspirations", hasSubmenu: false },
  { label: "Store finder", href: "#", hasSubmenu: false },
  { label: "Login", href: "#", hasSubmenu: false },
  { label: "Contact", href: "/contact", hasSubmenu: false },
];

const hospitalityCollections = [
  { label: "Essence", href: "/hospitality/porcelain/essence" },
  { label: "Hampton", href: "/hospitality/porcelain/hampton" },
  { label: "Atelier", href: "/hospitality/porcelain/atelier" },
  { label: "Baroness", href: "/hospitality/porcelain/baroness" },
  { label: "Beaulieu", href: "/hospitality/porcelain/beaulieu" },
];

const hospitalityMaterials = [
  { label: "Porcelain", href: "/hospitality/porcelain" },
  { label: "Bone China", href: "/hospitality/bone-china" },
  { label: "Fine China", href: "/hospitality/fine-china" },
  { label: "Maxadura", href: "/hospitality/maxadura" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { items: wishlistItems } = useWishlist();
  const hasWishlistItems = wishlistItems.length > 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isPageDark = DARK_HEADER_ROUTES.includes(pathname);
  const isDark = isPageDark || scrolled;
  const strokeColor = isDark ? "#1A1A1A" : "white";
  const textColor = isDark ? "text-charcoal" : "text-white";

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setSubmenuOpen(false);
    setHoveredItem(null);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    if (menuOpen) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [menuOpen, closeAll]);

  const handleItemHover = (label: string, hasSubmenu: boolean) => {
    setHoveredItem(label);
    if (hasSubmenu) {
      setSubmenuOpen(true);
    } else {
      setSubmenuOpen(false);
    }
  };

  const handleMenuMouseLeave = () => {
    if (!submenuOpen) {
      setHoveredItem(null);
    }
  };

  return (
    <>
      {/* Header Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
          scrolled
            ? "bg-[#f6f6f5]/60 backdrop-blur-[40px] shadow-[0_1px_0_0_rgba(0,0,0,0.04),0_4px_20px_-4px_rgba(0,0,0,0.06)]"
            : ""
        }`}
        style={scrolled ? { WebkitBackdropFilter: "blur(40px) saturate(1.4)", backdropFilter: "blur(40px) saturate(1.4)" } : undefined}
      >
        <div className="mx-auto flex h-[104px] max-w-[1366px] items-center justify-between px-[160px]">
          <button
            className="flex items-center gap-[10px] cursor-pointer"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg width="19" height="10" viewBox="0 0 19 10" fill="none">
              <line y1="1" x2="19" y2="1" stroke={strokeColor} strokeWidth="1" />
              <line y1="9" x2="19" y2="9" stroke={strokeColor} strokeWidth="1" />
            </svg>
            <span className={`text-[16px] font-light leading-normal ${textColor}`}>
              Menu
            </span>
          </button>

          <Link href="/" className="absolute left-1/2 top-[24px] -translate-x-1/2 -translate-y-[50px]">
            {isDark ? (
              <Image
                src="/images/logo-dark.png"
                alt="Royal Porcelain"
                width={220}
                height={55}
                className="object-contain"
                priority
              />
            ) : (
              <Image
                src="/images/logo-white.png"
                alt="Royal Porcelain"
                width={220}
                height={55}
                className="object-contain"
                priority
              />
            )}
          </Link>

          <div className="flex items-center gap-[15px]">
            <button aria-label="Account" className="cursor-pointer">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <circle cx="15" cy="10" r="5" stroke={strokeColor} strokeWidth="1" />
                <path d="M5 28c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke={strokeColor} strokeWidth="1" fill="none" />
              </svg>
            </button>
            <button aria-label="Cart" className="cursor-pointer">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M8 10h14l-2 12H10L8 10z" stroke={strokeColor} strokeWidth="1" fill="none" />
                <line x1="8" y1="10" x2="6" y2="5" stroke={strokeColor} strokeWidth="1" />
              </svg>
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className={`relative flex items-center justify-center cursor-pointer ${
                hasWishlistItems
                  ? `w-[34px] h-[34px] border-[1.5px] rounded-[4px] ${isDark ? "border-charcoal" : "border-white"}`
                  : ""
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 30 30" fill={hasWishlistItems ? strokeColor : "none"}>
                <path d="M15 25s-8-5.5-8-11a5 5 0 0 1 8-3.5A5 5 0 0 1 23 14c0 5.5-8 11-8 11z" stroke={strokeColor} strokeWidth="1" />
              </svg>
            </Link>
            <button aria-label="Search" className="cursor-pointer">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <circle cx="13" cy="13" r="7" stroke={strokeColor} strokeWidth="1" />
                <line x1="18" y1="18" x2="25" y2="25" stroke={strokeColor} strokeWidth="1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40" onClick={closeAll} />
      )}

      {/* Submenu Panel (lower z-index, slides behind main panel) */}
      <div
        className={`fixed top-0 left-0 h-full w-screen z-[45] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]
          ${menuOpen && submenuOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={menuOpen && submenuOpen ? { paddingLeft: "28vw" } : undefined}
        onMouseLeave={() => {
          setSubmenuOpen(false);
          setHoveredItem(null);
        }}
      >
        <div className="h-full w-full bg-[#EAE8E5E5] backdrop-blur-[99.3px]">
          <div className="flex gap-[80px] pt-[114px] pl-[104px] pr-[60px]">
            {/* Collections */}
            <div className="flex flex-col">
              <p className="text-[16px] min-[1600px]:text-[22px] font-extralight leading-[40px] min-[1600px]:leading-[89px] text-charcoal">
                Collection
              </p>
              <nav className="flex flex-col">
                {hospitalityCollections.map((item, i) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-[14px] min-[1600px]:text-[18px] leading-[40px] min-[1600px]:leading-[89px] text-charcoal transition-opacity hover:opacity-70 ${
                      i === 0 ? "font-light" : "font-extralight"
                    }`}
                    onClick={closeAll}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Materials */}
            <div className="flex flex-col">
              <p className="text-[16px] min-[1600px]:text-[22px] font-extralight leading-[40px] min-[1600px]:leading-[89px] text-charcoal">
                Materials
              </p>
              <nav className="flex flex-col">
                {hospitalityMaterials.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-[14px] min-[1600px]:text-[18px] font-extralight leading-[40px] min-[1600px]:leading-[89px] text-charcoal transition-opacity hover:opacity-70"
                    onClick={closeAll}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu Panel (higher z-index, slides from left) */}
      <div
        className={`fixed top-0 left-0 h-full w-[28vw] bg-beige z-50 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close button */}
        <div className="px-[160px] pt-[46px]">
          <button
            className="flex items-center gap-[10px] cursor-pointer"
            onClick={closeAll}
            aria-label="Close menu"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <line x1="1" y1="1" x2="13" y2="13" stroke="#1a1a1a" strokeWidth="1.2" />
              <line x1="13" y1="1" x2="1" y2="13" stroke="#1a1a1a" strokeWidth="1.2" />
            </svg>
            <span className="text-[16px] font-light leading-normal text-charcoal">
              Close
            </span>
          </button>
        </div>

        {/* Nav Links */}
        <nav
          className="flex flex-col px-[100px] min-[1600px]:px-[160px]  pt-[55px]"
          onMouseLeave={handleMenuMouseLeave}
        >
          {navLinks.map((link) => {
            const isHovered = hoveredItem === link.label;
            const isHospitality = link.label === "Hospitality";

            return (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => handleItemHover(link.label, link.hasSubmenu)}
              >
                {/* Active highlight background */}
                {isHovered && isHospitality && (
                  <div className="absolute -left-[86px] top-1/2 -translate-y-1/2 w-[309px] h-[78px] bg-porcelain rounded-[2px] -z-10" />
                )}

                <Link
                  href={link.href}
                  className={`group relative flex items-center text-[18px] min-[1600px]:text-[22px] leading-[50px] min-[1600px]:leading-[70px] text-charcoal transition-all duration-200 hover:opacity-70 ${
                    isHovered && isHospitality
                      ? "font-light"
                      : "font-extralight"
                  }`}
                  onClick={closeAll}
                >
                  <span>{link.label}</span>

                  {isHospitality && (
                    <svg
                      width="25"
                      height="8"
                      viewBox="0 0 25 8"
                      fill="none"
                      className={`ml-auto transition-all duration-300 ease-out ${
                        isHovered
                          ? "opacity-100 translate-x-0"
                          : "opacity-40 -translate-x-1"
                      }`}
                    >
                      <line x1="0" y1="4" x2="23" y2="4" stroke="#1a1a1a" strokeWidth="0.8" />
                      <line x1="18" y1="1" x2="24" y2="4" stroke="#1a1a1a" strokeWidth="0.8" />
                      <line x1="18" y1="7" x2="24" y2="4" stroke="#1a1a1a" strokeWidth="0.8" />
                    </svg>
                  )}
                </Link>
              </div>
            );
          })}
        </nav>
      </div>
    </>
  );
}
