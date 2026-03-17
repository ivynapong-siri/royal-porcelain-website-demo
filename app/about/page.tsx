import Image from "next/image";
import HeroSection from "../components/HeroSection";

interface ContentBlockProps {
  title: string;
  text: string;
  imageSrc: string;
  imageAlt: string;
  reversed?: boolean;
  bgClass?: string;
}

function ContentBlock({
  title,
  text,
  imageSrc,
  imageAlt,
  reversed = false,
  bgClass = "bg-porcelain",
}: ContentBlockProps) {
  const textCol = (
    <div className="flex flex-1 flex-col justify-center gap-[20px]">
      <h2 className="text-[32px] font-extralight leading-[40px] text-charcoal">
        {title}
      </h2>
      <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-60">
        {text}
      </p>
    </div>
  );

  const imageCol = (
    <div className="flex flex-1 items-center justify-center">
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={498}
        height={499}
        className="object-cover"
      />
    </div>
  );

  return (
    <section className={bgClass}>
      <div className="mx-auto flex max-w-[1366px] items-center gap-[80px] px-[160px] py-[120px]">
        {reversed ? (
          <>
            {imageCol}
            {textCol}
          </>
        ) : (
          <>
            {textCol}
            {imageCol}
          </>
        )}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-about.jpg"
        title="About Us"
      />

      <section className="bg-porcelain">
        <div className="mx-auto flex max-w-[1366px] items-start gap-[80px] px-[160px] py-[120px]">
          <div className="flex flex-1 flex-col gap-[24px]">
            <h2 className="text-[32px] font-extralight leading-[40px] text-charcoal">
              Royal Porcelain designs and produces tableware for professional
              and domestic environments where clarity, consistency, and
              endurance matter.
            </h2>
            <p className="text-[16px] font-light leading-[24px] text-charcoal opacity-60">
              For over three decades, our work has been shaped by a commitment
              to material excellence and understated design. Every piece is
              conceived to perform — across seasons, services, and settings —
              with a quality that speaks quietly but clearly.
            </p>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <Image
              src="/images/about-plate-outline.png"
              alt="Porcelain plate outline"
              width={498}
              height={499}
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <ContentBlock
        title="Mission"
        text="We serve through clarity, craftsmanship, and responsibility — shaping porcelain that elevates daily life and professional service."
        imageSrc="/images/about-mission.jpg"
        imageAlt="Royal Porcelain mission"
        reversed
        bgClass="bg-beige"
      />

      <ContentBlock
        title="Vision"
        text="To be a global reference in refined tableware, where design, performance, and partnership come together with quiet confidence."
        imageSrc="/images/about-vision.jpg"
        imageAlt="Royal Porcelain vision"
      />

      <ContentBlock
        title="Values"
        text="We take care of people, uphold standards, and act with clarity. Integrity runs through everything — from the materials we choose to the partnerships we build. We believe that excellence is a daily practice, and that lasting quality starts with honest intention."
        imageSrc="/images/about-values.jpg"
        imageAlt="Royal Porcelain values"
        reversed
        bgClass="bg-beige"
      />

      <ContentBlock
        title="Craft & Making"
        text="Where form follows care — and every decision is made to last."
        imageSrc="/images/about-craft.jpg"
        imageAlt="Royal Porcelain craft and making"
      />
    </>
  );
}
