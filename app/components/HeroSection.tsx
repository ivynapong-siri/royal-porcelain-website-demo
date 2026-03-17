import Link from "next/link";
import Image from "next/image";

interface HeroSectionProps {
  backgroundImage: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  height?: string;
  gradientWidth?: string;
}

export default function HeroSection({
  backgroundImage,
  title,
  subtitle,
  ctaText,
  ctaHref = "#",
  height = "h-[768px]",
  gradientWidth = "w-[73.3%]",
}: HeroSectionProps) {
  return (
    <section className={`relative ${height} w-full overflow-hidden bg-charcoal`}>
      <Image src={backgroundImage} alt="" fill className="object-cover object-center" priority />

      <div
        className={`absolute left-0 top-0 h-full ${gradientWidth} bg-gradient-to-r from-charcoal from-[15%] to-transparent`}
      />

      <div className="absolute left-0 top-0 h-[254px] w-full bg-gradient-to-b from-black/40 to-transparent mix-blend-multiply" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1366px] flex-col justify-center px-[160px]">
        <div className="flex max-w-[722px] flex-col gap-[35px]">
          <h1 className="text-[40px] font-extralight leading-[46px] text-porcelain whitespace-pre-line">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[16px] font-light leading-[24px] text-porcelain max-w-[384px]">
              {subtitle}
            </p>
          )}
          {ctaText && (
            <Link href={ctaHref} className="btn-outline-light w-fit">
              {ctaText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
