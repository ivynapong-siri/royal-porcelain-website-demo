import Image from "next/image";
import Link from "next/link";
import HeroSection from "../../components/HeroSection";
import { materials } from "../../lib/productHierarchy";

export default function AtelierPage() {
  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-hospitality.jpg"
        title="Porcelain"
        height="h-[617px]"
      />

      {materials.map((material, index) => (
        <section
          key={material.name}
          className="mx-auto max-w-[1366px] px-[160px] overflow-hidden"
        >
          <div
            className={`flex items-start gap-[80px] py-[100px] ${
              index % 2 === 0 ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div className="shrink-0">
              <Image
                src={material.image}
                alt={material.name}
                width={495}
                height={495}
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-[30px] pt-[112px]">
              <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
                {material.name}
              </h2>
              <p className="text-[16px] font-light leading-[24px] text-charcoal/70 max-w-[325px]">
                {material.description}
              </p>
              <Link
                href={`/hospitality/${material.slug}`}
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
