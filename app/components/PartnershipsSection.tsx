import Link from "next/link";
import Image from "next/image";

const articles = [
  {
    date: "17 Oct 2025",
    title: "The Making of a Royal Porcelain Classic",
    image: "",
    dark: false,
  },
  {
    date: "17 Oct 2025",
    title: "Craftsmanship Behind Every Piece",
    image: "/images/partnership-1.jpg",
    dark: true,
  },
  {
    date: "17 Oct 2025",
    title: "Designed for the Modern Dining Experience",
    image: "",
    dark: false,
  },
];

export default function PartnershipsSection() {
  return (
    <section className="mx-auto max-w-[1366px] px-[160px] py-[120px]">
      <div className="flex items-center justify-between mb-[80px]">
        <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
          Presences &amp; Partnerships
        </h2>
        <Link href="/inspirations" className="btn-outline-dark">
          View all
        </Link>
      </div>

      <div className="flex gap-0">
        {articles.map((article, idx) => (
          <div
            key={idx}
            className={`relative flex flex-col justify-between w-[355px] h-[468px] px-[38px] py-[60px] ${
              article.dark ? "text-white" : "text-charcoal"
            }`}
          >
            {article.image && (
              <>
                <Image
                  src={article.image}
                  alt=""
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
              </>
            )}
            <div className="relative z-10 flex flex-col h-full">
              <div className="h-px w-0 border-l border-current absolute left-0 top-0 bottom-0" />
              <p className="text-[16px] font-light leading-[24px]">
                {article.date}
              </p>
              <p className="text-[20px] font-light leading-[28px] mt-auto max-w-[270px]">
                {article.title}
              </p>
              <Link
                href="/inspirations"
                className={`mt-[40px] w-fit ${
                  article.dark ? "btn-outline-light" : "btn-outline-dark"
                }`}
              >
                Read more
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
