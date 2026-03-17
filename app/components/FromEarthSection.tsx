"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const collections = [
  {
    name: "Essence",
    slug: "essence",
    material: "porcelain",
    image: "/images/collection-essence.jpg",
    description:
      "A refined collection that captures the essence of modern dining. Clean lines and subtle curves create a timeless silhouette suited for both intimate and grand occasions.",
  },
  {
    name: "Hampton",
    slug: "hampton",
    material: "porcelain",
    image: "/images/collection-hampton.jpg",
    description:
      "Inspired by coastal elegance, Hampton brings warmth and sophistication to any professional setting. Its organic textures evoke nature's quiet beauty.",
  },
  {
    name: "Atelier",
    slug: "atelier",
    material: "porcelain",
    image: "/images/collection-atelier.jpg",
    description:
      "Artisan-crafted character meets professional durability. Each piece in the Atelier collection balances artistry with enduring quality.",
  },
  {
    name: "Baroness",
    slug: "baroness",
    material: "porcelain",
    image: "/images/collection-baroness.jpg",
    description:
      "Bold and distinguished, Baroness embodies regal refinement. Designed for the most discerning establishments that demand presence and permanence.",
  },
  {
    name: "Beaulieu",
    slug: "beaulieu",
    material: "porcelain",
    image: "/images/collection-beaulieu.jpg",
    description:
      "Graceful proportions and delicate details define Beaulieu, a collection rooted in French artisanal tradition and timeless sophistication.",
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
        {collections.map((collection, index) => (
          <Link
            key={collection.name}
            href={`/hospitality/${collection.material}/${collection.slug}`}
            className="shrink-0 w-[487px] block"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="relative w-[487px] h-[487px] overflow-hidden cursor-pointer">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className={`object-cover transition-transform duration-700 ease-out ${
                  hoveredIndex === index ? "scale-105" : "scale-100"
                }`}
              />
            </div>

            <div
              className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                hoveredIndex === index
                  ? "max-h-[260px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="bg-porcelain px-[26px] py-[27px] h-[224px] flex flex-col">
                <h3 className="text-[24px] font-extralight leading-[34px] text-charcoal mb-[16px]">
                  {collection.name}
                </h3>
                <p className="text-[16px] font-light leading-[22px] text-charcoal max-w-[427px]">
                  {collection.description}
                </p>
              </div>
            </div>

            <div
              className={`transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                hoveredIndex === index
                  ? "max-h-0 opacity-0 overflow-hidden"
                  : "max-h-[60px] opacity-100 overflow-visible"
              }`}
            >
              <h3 className="text-[24px] font-extralight leading-[34px] text-charcoal px-[20px] pt-[22px]">
                {collection.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom: View All + Arrows */}
      <div className="px-[160px] mt-[60px] flex items-center justify-between">
        <Link href="/hospitality" className="btn-outline-dark">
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
