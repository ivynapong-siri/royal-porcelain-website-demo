import Image from "next/image";
import Link from "next/link";
import HeroSection from "../../components/HeroSection";
import { getMaterial } from "../../lib/productHierarchy";
import { notFound } from "next/navigation";

const collectionDescriptions: Record<string, string> = {
  essence:
    "A refined collection that captures the essence of modern dining. Clean lines and subtle curves create a timeless silhouette.",
  hampton:
    "Inspired by coastal elegance, Hampton brings warmth and sophistication to any professional setting.",
  atelier:
    "Artisan-crafted character meets professional durability. Each piece balances artistry with enduring quality.",
  baroness:
    "Bold and distinguished, Baroness embodies regal refinement suited for the most discerning establishments.",
  beaulieu:
    "Graceful proportions and delicate details define Beaulieu, a collection rooted in French artisanal tradition.",
};

const collectionDetailImages: Record<string, string> = {
  essence: "/images/hospitality-collection-essence.jpg",
  hampton: "/images/hospitality-collection-hampton.jpg",
  atelier: "/images/hospitality-collection-atelier.jpg",
  baroness: "/images/hospitality-collection-baroness.jpg",
  beaulieu: "/images/hospitality-collection-beaulieu.jpg",
};

export default async function MaterialPage({
  params,
}: {
  params: Promise<{ material: string }>;
}) {
  const { material: materialSlug } = await params;
  const material = getMaterial(materialSlug);

  if (!material) return notFound();

  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-hospitality.jpg"
        title={material.name}
        height="h-[617px]"
      />

      {material.collections.map((collection, index) => (
        <section
          key={collection.name}
          className="mx-auto max-w-[1366px] px-[160px] overflow-hidden"
        >
          <div
            className={`flex items-start gap-[80px] py-[100px] ${
              index % 2 === 0 ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div className="shrink-0">
              <Image
                src={
                  collectionDetailImages[collection.slug] ||
                  "/images/hospitality-tableware.jpg"
                }
                alt={collection.name}
                width={495}
                height={495}
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-[30px] pt-[112px]">
              <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
                {collection.name}
              </h2>
              <p className="text-[16px] font-light leading-[24px] text-charcoal/70 max-w-[325px]">
                {collectionDescriptions[collection.slug] ||
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et do"}
              </p>
              <Link
                href={`/hospitality/${materialSlug}/${collection.slug}`}
                className="btn-outline-dark w-fit mt-[30px]"
              >
                Discover now
              </Link>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
