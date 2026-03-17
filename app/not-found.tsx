import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <Image
        src="/images/hero-404.jpg"
        alt=""
        fill
        className="object-cover object-center"
        priority
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex flex-col items-center gap-[24px] text-center">
        <h1 className="text-[40px] font-extralight leading-[46px] text-porcelain">
          Error
        </h1>
        <span className="text-[200px] font-extralight leading-none text-porcelain">
          404
        </span>
        <p className="text-[20px] font-light leading-[28px] text-porcelain">
          Page not found
        </p>
        <div className="mt-[8px] flex flex-col gap-[4px]">
          <p className="text-[16px] font-light leading-[24px] text-porcelain">
            It&apos;s looking like you may have taken a wrong turn.
          </p>
          <p className="text-[16px] font-light leading-[24px] text-porcelain">
            Don&apos;t worry...it happens to the most of us.
          </p>
        </div>
        <Link href="/" className="btn-outline-light mt-[16px]">
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
