import Image from "next/image";
import Link from "next/link";
import HeroSection from "../components/HeroSection";

export default function PrivateLabelsPage() {
  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-hospitality.jpg"
        title="Private Labels"
        subtitle="OEM manufacturing and customised collections shaped for hospitality groups, corporate partners, and global organisations"
        height="h-[617px]"
      />

      {/* Content Section */}
      <section className="bg-porcelain">
        <div className="mx-auto max-w-[1366px] flex items-start gap-[98px] pl-[179px] pr-[160px] pt-[116px] pb-[118px]">
          <div className="w-[497px] shrink-0">
            <Image
              src="/images/about-bowl.jpg"
              alt="Royal Porcelain private label craftsmanship"
              width={497}
              height={485}
              className="object-cover"
            />
          </div>
          <div className="pt-[99px] max-w-[416px]">
            <p className="text-[16px] font-light leading-[24px] text-charcoal">
              Royal Porcelain supports hospitality groups, corporate clients,
              and brand owners in developing tableware that carries their
              identity with clarity and precision. OEM manufacturing to
              customised collections, every solution is engineered for
              performance, consistency, and long-term service in professional
              environments.
            </p>
          </div>
        </div>
      </section>

      {/* Section - OEM + Customised */}
      <section className="bg-[#EAE8E5]">
        <div className="mx-auto max-w-[1366px]">
          {/* Row 1: OEM (text left, image right) */}
          <div className="flex items-start pl-[179px]">
            <div className="w-[429px] shrink-0 pt-[250px]">
              <h2 className="text-[40px] font-extralight leading-[46px] text-[#000]">
                OEM Private Labels
              </h2>
              <p className="text-[16px] font-light leading-[24px] text-[#000] mt-[30px]">
                Manufacturing tableware to client specification — at scale,
                with consistency and control.
              </p>
              <Link
                href="/private-labels/oem"
                className="btn-outline-dark mt-[40px] inline-flex"
              >
                Explore More
              </Link>
            </div>
            <div className="ml-[75px] shrink-0 pt-[101px]">
              <Image
                src="/images/collection-baroness.jpg"
                alt="OEM Private Labels"
                width={524}
                height={524}
                className="object-cover"
              />
            </div>
          </div>

          {/* Row 2: Customised (image left, text right) */}
          <div className="flex items-start pl-[179px] pt-[142px] pb-[132px]">
            <div className="shrink-0">
              <Image
                src="/images/collection-atelier.jpg"
                alt="Customised Private Labels"
                width={524}
                height={524}
                className="object-cover"
              />
            </div>
            <div className="ml-[87px] w-[417px] shrink-0 pt-[128px]">
              <h2 className="text-[40px] font-extralight leading-[46px] text-[#000]">
                Customised Private Labels
              </h2>
              <p className="text-[16px] font-light leading-[24px] text-[#000] mt-[25px]">
                Tailored adaptations of Royal Porcelain custom collections
                for professional environments.
              </p>
              <Link
                href="/private-labels/customised"
                className="btn-outline-dark mt-[40px] inline-flex"
              >
                Explore More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
