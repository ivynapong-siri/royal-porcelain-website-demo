import Link from "next/link";
import Image from "next/image";

export default function HeritageSection() {
  return (
    <section className="bg-beige">
      <div className="mx-auto max-w-[1366px] px-[160px] py-[120px]">
        <div className="flex gap-[77px]">
          <div className="flex flex-col gap-[60px] max-w-[498px]">
            <div className="flex flex-col gap-[30px]">
              <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
                Heritage &amp; Craft
              </h2>
              <div className="flex flex-col gap-[16px]">
                <p className="text-[24px] font-extralight leading-[32px] text-charcoal">
                  Since 1983, Royal Porcelain has shaped dining experiences
                  around the world — through quiet excellence, technical
                  mastery, and enduring design.
                </p>
                <p className="text-[16px] font-light leading-[24px] text-charcoal">
                  Our legacy is built on flawless production, timeless form,
                  and a deep understanding of both tradition and progress.
                  Today, our collections are trusted globally across
                  hospitality, retail, and custom OEM sectors, serving the
                  moments that matter with clarity, calm, and presence.
                </p>
              </div>
            </div>
            <Link href="/heritage" className="btn-outline-dark w-fit">
              Discover now
            </Link>
          </div>
          <div className="relative w-[455px] h-[342px] overflow-hidden rounded-[10px] self-end">
            <Image
              src="/images/heritage-craft.jpg"
              alt="Heritage & Craft"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
