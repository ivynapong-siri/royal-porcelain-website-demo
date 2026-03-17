"use client";

import Image from "next/image";
import { useState } from "react";

const journeyItems = [
  {
    period: "Since 1983",
    text: "Founded as TG Ceramic Industry, the company began producing high-quality porcelain tableware in Saraburi, Thailand. From the outset, the focus was on material purity and craftsmanship — values that continue to define Royal Porcelain today.",
  },
  {
    period: "1990s–2000s",
    text: "The company expanded its reach internationally, establishing export partnerships across Asia, Europe, and the Middle East. Investment in advanced kiln technology and a growing portfolio of hospitality-grade collections positioned Royal Porcelain as a trusted partner for the global hotel and restaurant industry.",
  },
  {
    period: "2010s",
    text: "A decade of innovation saw the introduction of Maxadura — a proprietary ultra-durable porcelain body. Design collaborations deepened, and collections were refined to meet the evolving needs of fine dining and luxury hospitality worldwide.",
  },
  {
    period: "Today",
    text: "Royal Porcelain stands as a global reference in refined tableware. With a renewed brand identity and an unwavering commitment to craft, the company continues to shape porcelain that elevates daily life and professional service.",
  },
];

const timelineItems = [
  { year: "1983", text: "TG Ceramic founded" },
  { year: "1986", text: "Siam City Cement invests" },
  { year: "1988", text: "Rebranded as Royal Porcelain" },
  { year: "1989", text: "First Bone China production" },
  { year: "1995", text: "70% export volume" },
  { year: "2000", text: "Company listed as public" },
  { year: "2002", text: "Joint venture with Livellara" },
  { year: "2005", text: "Private Thai ownership" },
  { year: "2017", text: "Maxadura launched" },
  { year: "2023", text: "40th Anniversary" },
  { year: "2025", text: "Global rebranding" },
];

export default function HeritagePage() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <>
      {/* Top hero section - light beige background */}
      <section className="bg-beige pt-[104px]">
        <div className="mx-auto flex max-w-[1366px] items-start gap-[80px] px-[160px] py-[80px]">
          <div className="w-[455px] shrink-0">
            <Image
              src="/images/heritage-craft.jpg"
              alt="Royal Porcelain heritage craftsmanship"
              width={455}
              height={455}
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-[24px] pt-[40px]">
            <h1 className="text-[40px] font-extralight leading-[46px] text-charcoal">
              Heritage
            </h1>
            <p className="text-[24px] font-extralight leading-[32px] text-charcoal">
              Founded in 1983 in Saraburi, Thailand, Royal Porcelain has spent
              four decades refining the art and science of porcelain. What began
              as a local ceramics manufacturer has grown into an internationally
              recognised producer of fine tableware.
            </p>
            <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-60">
              Our story is one of steady commitment — to material excellence,
              design integrity, and lasting partnerships. From our earliest
              kilns to today&apos;s state-of-the-art production, every stage of
              our journey reflects a belief that quality endures.
            </p>
          </div>
        </div>
      </section>

      {/* Our Journey section */}
      <section className="bg-porcelain">
        <div className="mx-auto flex max-w-[1366px] items-start gap-[80px] px-[160px] py-[120px]">
          <div className="flex w-[380px] shrink-0 flex-col gap-[20px]">
            <h1 className="text-[40px] font-extralight leading-[46px] text-charcoal">
              Our Journey
            </h1>
            <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-60">
              From humble beginnings to international recognition — each chapter
              of our story has been shaped by craft, care, and an enduring
              pursuit of excellence.
            </p>
          </div>

          <div className="flex flex-1 flex-col">
            {journeyItems.map((item, index) => (
              <div key={item.period} className="border-t border-charcoal/20">
                <button
                  className="flex w-full items-center justify-between py-[24px] cursor-pointer"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  aria-expanded={openIndex === index}
                >
                  <h4 className="text-[20px] font-light leading-[28px] text-charcoal">
                    {item.period}
                  </h4>
                  <svg
                    width="16"
                    height="10"
                    viewBox="0 0 16 10"
                    fill="none"
                    className={`transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      d="M1 1l7 7 7-7"
                      stroke="#1a1a1a"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index
                      ? "max-h-[300px] pb-[24px]"
                      : "max-h-0"
                  }`}
                >
                  <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-60">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
            <div className="border-t border-charcoal/20" />
          </div>
        </div>
      </section>

      {/* Timeline carousel */}
      <section className="bg-porcelain pb-[120px]">
        <div className="mx-auto max-w-[1366px] px-[160px]">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-[40px] pb-[20px]">
              {timelineItems.map((item) => (
                <div
                  key={item.year}
                  className="flex shrink-0 flex-col items-center gap-[16px]"
                >
                  <div className="flex size-[75px] items-center justify-center overflow-hidden rounded-full bg-beige">
                    <span className="text-[16px] font-extralight text-charcoal">
                      {item.year}
                    </span>
                  </div>
                  <p className="w-[90px] text-center text-[14px] font-light leading-[18px] text-charcoal opacity-60">
                    {item.year} – {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
