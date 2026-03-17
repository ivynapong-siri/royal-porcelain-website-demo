import Image from "next/image";
import HeroSection from "../components/HeroSection";

const articles = [
  {
    title: "Serving Stillness",
    description:
      "A visual study of quiet presentation — where tableware steps back and stillness takes form.",
    image: "/images/collection-hampton.jpg",
    layout: "text-left" as const,
    hasBg: false,
  },
  {
    title: "Porcelain in Practice",
    description:
      "Inside a Bangkok restaurant — how RPC is used daily under pressure, with elegance and endurance.",
    image: "/images/collection-atelier.jpg",
    layout: "image-left" as const,
    hasBg: true,
  },
  {
    title: "Quiet Colour",
    description:
      "How neutral tones — Porcelain White, Misty Grey, and Elegant Beige-Grey — shape mood and material harmony.",
    image: "/images/collection-baroness.jpg",
    layout: "text-left" as const,
    hasBg: false,
  },
  {
    title: "At the Table, With\u2026",
    description:
      "Conversations over shared meals. This edition: an artist hosting lunch using Royal Porcelain Bone China series.",
    image: "/images/collection-essence.jpg",
    layout: "image-left" as const,
    hasBg: true,
  },
  {
    title: "Seasonal Table: Late Afternoon Light",
    description:
      "A table setting shaped by season — soft shadows, warm porcelain, and understated glassware.",
    image: "/images/collection-beaulieu.jpg",
    layout: "text-left" as const,
    hasBg: false,
  },
  {
    title: "From Clay to Clarity",
    description:
      "A quiet look at how material becomes porcelain — from slip to firing, refined through process.",
    image: "/images/heritage-craft.jpg",
    layout: "image-left" as const,
    hasBg: true,
  },
  {
    title: "Clean Glaze, Clean Form",
    description:
      "Royal Porcelain\u2019s in-house glaze technology supports clarity, hygiene, and tone — all without visible effect.",
    image: "/images/about-bowl.jpg",
    layout: "text-left" as const,
    hasBg: false,
  },
];

function ArticleRow({
  title,
  description,
  image,
  layout,
  hasBg,
}: (typeof articles)[number]) {
  const textBlock = (
    <div className="flex w-[410px] shrink-0 flex-col justify-center">
      <h3 className="text-[40px] font-extralight leading-[46px] text-charcoal">
        {title}
      </h3>
      <p className="mt-[47px] text-[16px] font-light leading-[24px] text-charcoal max-w-[386px]">
        {description}
      </p>
    </div>
  );

  const imageBlock = (
    <div className="relative h-[515px] w-[515px] shrink-0 overflow-hidden">
      <Image src={image} alt={title} fill className="object-cover" />
    </div>
  );

  const content =
    layout === "text-left" ? (
      <div className="mx-auto flex max-w-[1366px] items-center gap-[100px] px-[160px]">
        {textBlock}
        {imageBlock}
      </div>
    ) : (
      <div className="mx-auto flex max-w-[1366px] items-center gap-[120px] px-[160px]">
        {imageBlock}
        {textBlock}
      </div>
    );

  if (hasBg) {
    return (
      <section className="bg-beige py-[82px]">
        {content}
      </section>
    );
  }

  return <section className="py-[82px]">{content}</section>;
}

export default function InspirationsPage() {
  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-about.jpg"
        title="Editorials"
        height="h-[617px]"
      />

      <div className="bg-porcelain">
        {articles.map((article) => (
          <ArticleRow key={article.title} {...article} />
        ))}
      </div>
    </>
  );
}
