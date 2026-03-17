import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-[1366px] px-[160px] py-[200px]">
      <div className="flex items-start gap-[77px]">
        <div className="w-[455px] shrink-0">
          <Image
            src="/images/about-bowl.jpg"
            alt="Royal Porcelain craftsmanship"
            width={455}
            height={342}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-[20px] pt-[91px]">
          <h2 className="text-[40px] font-extralight leading-[20px] text-charcoal">
            About us
          </h2>
          <p className="text-[32px] font-extralight leading-[40px] text-charcoal max-w-[498px] mt-[30px]">
            Timeless tableware, trusted by professionals and loved at home
            — where lasting design turns every setting into an experience.
          </p>
        </div>
      </div>
    </section>
  );
}
