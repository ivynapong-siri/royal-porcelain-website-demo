"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import HeroSection from "../../components/HeroSection";
import ProductModal from "../../components/ProductModal";

const collections = [
  { name: "Hampton", slug: "hampton", image: "/images/collection-hampton.jpg" },
  { name: "Atelier", slug: "atelier", image: "/images/collection-atelier.jpg" },
  { name: "Baroness", slug: "baroness", image: "/images/collection-baroness.jpg" },
  { name: "Essence", slug: "essence", image: "/images/collection-essence.jpg" },
  { name: "Beaulieu", slug: "beaulieu", image: "/images/collection-beaulieu.jpg" },
];

export default function CustomisedPrivateLabelsPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [modalCollection, setModalCollection] = useState<typeof collections[0] | null>(null);

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/images/hero-hospitality.jpg"
        title="Customised Private Labels"
        height="h-[617px]"
      />

      {/* Content Section (porcelain bg) */}
      <section className="bg-porcelain">
        <div className="mx-auto flex max-w-[1366px] items-start pl-[178px] pr-[160px] pt-[148px] pb-[120px]">
          <div className="relative h-[485px] w-[497px] shrink-0 overflow-hidden">
            <Image
              src="/images/about-bowl.jpg"
              alt="Customised private label porcelain"
              fill
              className="object-cover"
            />
          </div>
          <div className="ml-[103px] w-[442px] shrink-0 pt-[58px]">
            <p className="text-[16px] font-light leading-[24px] text-charcoal">
              Royal Porcelain supports organisations that require tableware aligned to their own identity, built on proven forms and materials. The Customised Private Label programme serves hospitality groups, corporate clients, airlines, cruise lines, and institutions operating across multiple locations. Clients select from a curated range of collections and define colours, artwork, branding, and packaging — while relying on the consistency and performance of Royal Porcelain bodies.
            </p>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="bg-[#EAE8E5] pb-[120px]">
        <div className="mx-auto max-w-[1366px]">
          <h2 className="pt-[125px] pl-[162px] text-[40px] font-extralight leading-[46px] text-charcoal">
            Custom Collections
          </h2>
        </div>
        <div
          ref={scrollRef}
          className="mt-[80px] flex gap-[11px] overflow-x-auto scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {collections.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => setModalCollection(col)}
              className="group flex shrink-0 flex-col items-center cursor-pointer"
            >
              <div className="relative h-[316px] w-[316px] overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="mt-[16px] text-[20px] font-light leading-[28px] text-charcoal">
                {col.name}
              </span>
            </button>
          ))}
        </div>
        <div className="mx-auto max-w-[1366px] mt-[60px] flex justify-center gap-[12px]">
          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: -340, behavior: "smooth" })}
            className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
            aria-label="Scroll left"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M6 1L1 6l5 5M1 6h14" stroke="#1a1a1a" strokeWidth="1" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollRef.current?.scrollBy({ left: 340, behavior: "smooth" })}
            className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
            aria-label="Scroll right"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M10 1l5 5-5 5M15 6H1" stroke="#1a1a1a" strokeWidth="1" />
            </svg>
          </button>
        </div>
      </section>

      {/* Contact Section (beige bg) */}
      <section className="bg-beige px-[177px] pt-[80px] pb-[100px]">
        <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
          Contact
        </h2>
        <div className="mt-[60px] flex items-start justify-center">
          <div className="flex flex-1 flex-col items-center gap-[12px] px-[40px]">
            <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
              Email
            </span>
            <a
              href="mailto:thorsten@attain2gain.com"
              className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
            >
              thorsten@attain2gain.com
            </a>
          </div>
          <div className="h-[60px] w-px bg-charcoal/20" />
          <div className="flex flex-1 flex-col items-center gap-[12px] px-[40px]">
            <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
              Mobile
            </span>
            <a
              href="tel:+4915123552379"
              className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
            >
              +4915123552379
            </a>
          </div>
          <div className="h-[60px] w-px bg-charcoal/20" />
          <div className="flex flex-1 flex-col items-center gap-[12px] px-[40px]">
            <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
              Website
            </span>
            <a
              href="https://www.attain2gain.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
            >
              www.attain2gain.com
            </a>
          </div>
        </div>
      </section>

      <ProductModal
        isOpen={!!modalCollection}
        onClose={() => setModalCollection(null)}
        productName={modalCollection?.name ?? ""}
        collectionName="Private Labels"
        imageSrc={modalCollection?.image ?? ""}
      />
    </>
  );
}
