"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import HeroSection from "../components/HeroSection";
import { materials } from "../lib/productHierarchy";

export default function HospitalityPage() {
  const collectionsScrollRef = useRef<HTMLDivElement>(null);
  const materialsScrollRef = useRef<HTMLDivElement>(null);

  const scroll = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right"
  ) => {
    if (!ref.current) return;
    const amount = 340;
    ref.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-hospitality.jpg"
        title="For Hotels, Restaurants & Professionals"
        height="h-[617px]"
      />

      {/* Tableware Section */}
      <section className="mx-auto max-w-[1366px] px-[160px] py-[120px] overflow-hidden">
        <div className="flex items-center gap-[80px]">
          <div className="shrink-0">
            <Image
              src="/images/hospitality-tableware.jpg"
              alt="Hospitality tableware"
              width={496}
              height={484}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-[35px]">
            <h2 className="text-[32px] font-extralight leading-[40px] text-charcoal">
              Hospitality
            </h2>
            <p className="text-[16px] font-light leading-[24px] text-charcoal/70 max-w-[384px]">
              From hotels to restaurants and cruise lines, each piece is crafted
              with clarity, purpose, and understated refinement.
            </p>
            <Link
              href="/hospitality/coming-soon"
              className="btn-outline-dark w-fit"
            >
              See the collections
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Carousel */}
      <section className="bg-beige-60 py-[100px]">
        <div className="mx-auto max-w-[1366px] px-[160px]">
          <div className="mb-[60px] flex items-center justify-between">
            <h2 className="text-[32px] font-extralight leading-[40px] text-charcoal">
              Collections
            </h2>
            <div className="flex gap-[12px]">
              <button
                onClick={() => scroll(collectionsScrollRef, "left")}
                className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
                aria-label="Scroll left"
              >
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path
                    d="M6 1L1 6l5 5M1 6h14"
                    stroke="#1a1a1a"
                    strokeWidth="1"
                  />
                </svg>
              </button>
              <button
                onClick={() => scroll(collectionsScrollRef, "right")}
                className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
                aria-label="Scroll right"
              >
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path
                    d="M10 1l5 5-5 5M15 6H1"
                    stroke="#1a1a1a"
                    strokeWidth="1"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          ref={collectionsScrollRef}
          className="flex gap-[24px] overflow-x-auto px-[160px] pb-[20px] scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {materials[0].collections.map((col) => (
            <Link
              key={col.name}
              href={`/hospitality/${materials[0].slug}/${col.slug}`}
              className="group shrink-0"
            >
              <div className="relative h-[316px] w-[316px] overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.name}
                  width={316}
                  height={316}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-[16px] text-[20px] font-light leading-[28px] text-charcoal">
                {col.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Materials Carousel */}
      <section className="py-[120px]">
        <div className="mx-auto max-w-[1366px] px-[160px]">
          <div className="mb-[60px] flex items-center justify-between">
            <h2 className="text-[32px] font-extralight leading-[40px] text-charcoal">
              Materials
            </h2>
            <div className="flex gap-[12px]">
              <button
                onClick={() => scroll(materialsScrollRef, "left")}
                className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
                aria-label="Scroll left"
              >
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path
                    d="M6 1L1 6l5 5M1 6h14"
                    stroke="#1a1a1a"
                    strokeWidth="1"
                  />
                </svg>
              </button>
              <button
                onClick={() => scroll(materialsScrollRef, "right")}
                className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
                aria-label="Scroll right"
              >
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path
                    d="M10 1l5 5-5 5M15 6H1"
                    stroke="#1a1a1a"
                    strokeWidth="1"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          ref={materialsScrollRef}
          className="flex gap-[24px] overflow-x-auto px-[160px] pb-[20px] scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {materials.map((mat) => (
            <div key={mat.name} className="group shrink-0">
              <div className="relative h-[455px] w-[455px] overflow-hidden">
                <Image
                  src={mat.image}
                  alt={mat.name}
                  width={455}
                  height={455}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-[16px] text-[24px] font-extralight leading-[32px] text-charcoal">
                {mat.name}
              </h3>
              <p className="mt-[12px] text-[14px] font-light leading-[22px] text-charcoal/60 max-w-[380px]">
                {mat.description}
              </p>
              <Link
                href={`/hospitality/${mat.slug}`}
                className="btn-outline-dark w-fit mt-[24px]"
              >
                Discover now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
