import Link from "next/link";
import Image from "next/image";

const expertiseAreas = [
  {
    title: "Hospitality",
    image: "/images/expertise-hospitality.jpg",
    href: "/hospitality",
  },
  {
    title: "Retail",
    image: "/images/expertise-retail.jpg",
    href: "/hospitality/coming-soon",
  },
  {
    title: "Private Labels",
    image: "/images/expertise-private.jpg",
    href: "/private-labels",
  },
];

export default function ExpertiseSection() {
  return (
    <section className="bg-beige-60">
      <div className="mx-auto max-w-[1366px] px-[160px] py-[170px]">
        <div className="flex gap-[50px]">
          <div className="flex w-[374px] shrink-0 flex-col gap-[54px]">
            <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
              Areas of expertise
            </h2>
            <p className="text-[16px] font-light leading-[24px] text-charcoal max-w-[276px]">
              Royal Porcelain shapes tableware for hospitality, retail, and
              private label partners — combining timeless design with proven
              performance. Crafted with clarity and care, each piece serves
              with lasting elegance.
            </p>
          </div>
          <div className="flex gap-[14px]">
            {expertiseAreas.map((area) => (
              <Link
                key={area.title}
                href={area.href}
                className="group flex flex-col gap-[26px]"
              >
                <div className="relative h-[436px] w-[292px] overflow-hidden">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-[24px] font-extralight leading-[32px] text-charcoal">
                  {area.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
