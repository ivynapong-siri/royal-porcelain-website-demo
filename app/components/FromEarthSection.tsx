"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const materials = [
  {
    name: "Porcelain",
    image: "/images/collection-hampton.jpg",
    description:
      "Porcelain is the foundation of everything we make. Fired at extreme temperatures, it achieves a density and clarity that no other ceramic body can match — pure, strong, and unmistakably refined.",
  },
  {
    name: "Bone China",
    image: "/images/collection-atelier.jpg",
    description:
      "Bone China brings warmth into the equation. Its natural translucency gives it a human quality — elegant to look at, comfortable to hold, strong beyond its appearance. It balances refinement with reassurance, making it equally suited to formal settings and everyday rituals.",
  },
  {
    name: "Fine China",
    image: "/images/collection-baroness.jpg",
    description:
      "Fine China offers a delicate balance between lightness and resilience. Its smooth, luminous surface provides an ideal canvas for subtle glazes and detailed decoration — refined enough for fine dining, durable enough for daily service.",
  },
  {
    name: "Maxadura",
    image: "/images/collection-beaulieu.jpg",
    description:
      "Maxadura is our most advanced body — engineered for ultra-durability without compromising on aesthetics. Purpose-built for high-volume hospitality environments where performance and presentation must coexist.",
  },
];

export default function FromEarthSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -500 : 500,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full py-[100px]">
      {/* Header */}
      <div className="px-[160px] flex items-start justify-between mb-[75px]">
        <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
          From earth
        </h2>
        <p className="text-[16px] font-light leading-[24px] text-charcoal max-w-[515px]">
          From a shared foundation of earth and mineral, we shape four bodies.
          Porcelain, Fine China, Bone China, and Maxadura are formed with
          purpose to serve and endure in daily use.
        </p>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-[20px] overflow-x-auto scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {materials.map((material, index) => (
          <div
            key={material.name}
            className="shrink-0 w-[487px]"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Image */}
            <div className="relative w-[487px] h-[487px] overflow-hidden cursor-pointer">
              <Image
                src={material.image}
                alt={material.name}
                fill
                className={`object-cover transition-transform duration-700 ease-out ${
                  hoveredIndex === index ? "scale-105" : "scale-100"
                }`}
              />
            </div>

            {/* Hover Content Panel */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                hoveredIndex === index
                  ? "max-h-[260px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="bg-porcelain px-[26px] py-[27px] h-[224px] flex flex-col">
                <h3 className="text-[24px] font-extralight leading-[34px] text-charcoal mb-[16px]">
                  {material.name}
                </h3>
                <p className="text-[16px] font-light leading-[22px] text-charcoal max-w-[427px]">
                  {material.description}
                </p>
              </div>
            </div>

            {/* Name (visible when NOT hovered) */}
            <div
              className={`transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                hoveredIndex === index
                  ? "max-h-0 opacity-0 overflow-hidden"
                  : "max-h-[60px] opacity-100 overflow-visible"
              }`}
            >
              <h3 className="text-[24px] font-extralight leading-[34px] text-charcoal px-[20px] pt-[22px]">
                {material.name}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom: View All + Arrows */}
      <div className="px-[160px] mt-[60px] flex items-center justify-between">
        <Link href="#" className="btn-outline-dark">
          View all
        </Link>

        <div className="flex gap-[12px]">
          <button
            onClick={() => scroll("left")}
            className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
            aria-label="Scroll left"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M6 1L1 6l5 5M1 6h14" stroke="#1a1a1a" strokeWidth="1" />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            className="flex size-[44px] items-center justify-center rounded-full border border-charcoal/30 transition-opacity hover:opacity-70 cursor-pointer"
            aria-label="Scroll right"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M10 1l5 5-5 5M15 6H1" stroke="#1a1a1a" strokeWidth="1" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
