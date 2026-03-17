import Image from "next/image";

export default function ComingSoonPage() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="/images/hero-hospitality.jpg"
        alt=""
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center gap-[20px]">
        <h1 className="text-[56px] font-extralight leading-[64px] tracking-[4px] text-porcelain">
          Coming Soon
        </h1>
        <p className="text-[16px] font-light leading-[24px] text-porcelain/70">
          We are working on something beautiful. Stay tuned.
        </p>
      </div>
    </section>
  );
}
