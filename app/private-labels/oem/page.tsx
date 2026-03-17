import Image from "next/image";
import Link from "next/link";
import HeroSection from "../../components/HeroSection";

export default function OemPrivateLabelsPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/images/hero-hospitality.jpg"
        title="OEM Private Labels"
        height="h-[617px]"
      />

      {/* Content Section (porcelain bg) */}
      <section className="bg-porcelain">
        <div className="mx-auto max-w-[1366px] pl-[160px] pr-[160px] pt-[151px] pb-[120px]">
          <div className="flex items-start">
            <div className="relative h-[503px] w-[515px] shrink-0 overflow-hidden">
              <Image
                src="/images/collection-baroness.jpg"
                alt="OEM private label porcelain"
                width={515}
                height={503}
                className="object-cover"
              />
            </div>
            <div className="ml-[100px] w-[518px] shrink-0 pt-[76px]">
              <p className="text-[16px] font-light leading-[24px] text-charcoal">
                Royal Porcelain works with hospitality groups, global
                organisations, and brand owners requiring tableware produced to
                their own shapes, colours, and identity standards.
              </p>
              <p className="mt-[15px] text-[16px] font-light leading-[24px] text-charcoal">
                Our OEM programme supports the full development cycle — from
                shape and mould creation to the selection of porcelain bodies
                including Porcelain, Fine China, Bone China, and Maxadura, as
                well as the refinement of glazes and surface finishes.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width text band (y=1490 in Figma, 99px below flex section) */}
        <div className="mx-auto max-w-[1366px] px-[220px] pt-[99px] pb-[120px]">
          <p className="max-w-[926px] text-[16px] font-light leading-[24px] text-charcoal">
            Decals, artwork, backstamps, and packaging are developed to client
            specifications, supported by disciplined quality control and
            consistent volume production for long-term, multi-location
            programmes.
          </p>
        </div>
      </section>

      {/* Contact Section (beige bg) */}
      <section className="bg-beige">
        <div className="mx-auto max-w-[1366px] px-[177px] pt-[80px] pb-[100px]">
          <h2 className="mb-[60px] text-[40px] font-extralight leading-[46px] text-charcoal">
            Contact
          </h2>
          <div className="flex items-stretch">
            {/* Column 1: Email (starts at x=224, 47px from container edge) */}
            <div className="flex min-h-[158px] flex-1 flex-col pt-[71px] pl-[47px]">
              <div className="flex flex-col gap-[8px]">
                <div className="flex items-center gap-[12px]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 17"
                    fill="none"
                    className="shrink-0"
                  >
                    <rect
                      x="0.5"
                      y="0.5"
                      width="23"
                      height="16"
                      rx="2"
                      stroke="#1a1a1a"
                      fill="none"
                    />
                    <path
                      d="M1 1l11 8L23 1"
                      stroke="#1a1a1a"
                      fill="none"
                    />
                  </svg>
                  <span className="text-[16px] font-light leading-[24px] text-charcoal">
                    Email:
                  </span>
                </div>
                <a
                  href="mailto:thorsten@attain2gain.com"
                  className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
                >
                  thorsten@attain2gain.com
                </a>
              </div>
            </div>
            <div className="h-[158px] w-px shrink-0 bg-charcoal/20" />
            {/* Column 2: Mobile */}
            <div className="flex min-h-[158px] flex-1 flex-col pt-[71px] pl-[53px]">
              <div className="flex flex-col gap-[8px]">
                <div className="flex items-center gap-[12px]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="shrink-0"
                  >
                    <path
                      d="M17.9 13.8l-3.6-1.5a1 1 0 0 0-1 .2l-1.6 1.6a1 1 0 0 1-1.1.2A11.4 11.4 0 0 1 5.7 9.4a1 1 0 0 1 .2-1.1l1.6-1.6a1 1 0 0 0 .2-1L6.2 2.1a1 1 0 0 0-1-.7H2.6A1 1 0 0 0 1.6 3 16.5 16.5 0 0 0 17 18.4a1 1 0 0 0 1.6-1v-2.6a1 1 0 0 0-.7-1z"
                      stroke="#1a1a1a"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                  <span className="text-[16px] font-light leading-[24px] text-charcoal">
                    Mobile:
                  </span>
                </div>
                <a
                  href="tel:+4915123552379"
                  className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
                >
                  +4915123552379
                </a>
              </div>
            </div>
            <div className="h-[158px] w-px shrink-0 bg-charcoal/20" />
            {/* Column 3: Website */}
            <div className="flex min-h-[158px] flex-1 flex-col pt-[71px] pl-[50px]">
              <div className="flex flex-col gap-[8px]">
                <div className="flex items-center gap-[12px]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="#1a1a1a"
                      strokeWidth="1"
                      fill="none"
                    />
                    <path
                      d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                      stroke="#1a1a1a"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                  <Link
                    href="https://www.attain2gain.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
                  >
                    www.attain2gain.com
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
