"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useParams } from "next/navigation";
import ProductModal from "../../../components/ProductModal";

const collectionsData: Record<
  string,
  {
    name: string;
    description: string;
    heroImage: string;
    colors: { name: string; hex: string }[];
    shapes: string[];
    products: {
      name: string;
      image: string;
      sku: string;
      dimensions: string;
      material: string;
    }[];
  }
> = {
  hampton: {
    name: "Hampton",
    description:
      "The Hampton collection embodies understated sophistication — clean lines and a refined profile designed for environments where subtlety speaks volumes. Available in a range of finishes and adaptable to branded configurations.",
    heroImage: "/images/collection-hampton.jpg",
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Ivory", hex: "#F5F0E8" },
      { name: "Grey", hex: "#C8C4BF" },
    ],
    shapes: ["Round", "Oval", "Rectangular"],
    products: [
      { name: "Dinner Plate 27cm", image: "/images/collection-hampton.jpg", sku: "HMP-DP27", dimensions: "Ø 27cm", material: "Fine Porcelain" },
      { name: "Side Plate 19cm", image: "/images/collection-hampton.jpg", sku: "HMP-SP19", dimensions: "Ø 19cm", material: "Fine Porcelain" },
      { name: "Bowl 16cm", image: "/images/collection-hampton.jpg", sku: "HMP-BW16", dimensions: "Ø 16cm", material: "Fine Porcelain" },
      { name: "Cup 230ml", image: "/images/collection-hampton.jpg", sku: "HMP-CP23", dimensions: "230ml", material: "Fine Porcelain" },
    ],
  },
  atelier: {
    name: "Atelier",
    description:
      "Atelier draws on artisan craft traditions — organic textures and hand-finished details that bring warmth to professional settings. Each piece carries a distinctive tactile quality suited to modern dining concepts.",
    heroImage: "/images/collection-atelier.jpg",
    colors: [
      { name: "Sand", hex: "#D8CFC0" },
      { name: "Charcoal", hex: "#4A4A4A" },
      { name: "White", hex: "#FFFFFF" },
    ],
    shapes: ["Round", "Coupe", "Asymmetric"],
    products: [
      { name: "Dinner Plate 28cm", image: "/images/collection-atelier.jpg", sku: "ATL-DP28", dimensions: "Ø 28cm", material: "Fine Porcelain" },
      { name: "Pasta Bowl 24cm", image: "/images/collection-atelier.jpg", sku: "ATL-PB24", dimensions: "Ø 24cm", material: "Fine Porcelain" },
      { name: "Side Plate 17cm", image: "/images/collection-atelier.jpg", sku: "ATL-SP17", dimensions: "Ø 17cm", material: "Fine Porcelain" },
      { name: "Mug 350ml", image: "/images/collection-atelier.jpg", sku: "ATL-MG35", dimensions: "350ml", material: "Fine Porcelain" },
    ],
  },
  baroness: {
    name: "Baroness",
    description:
      "Baroness represents classical elegance reimagined for contemporary hospitality. Graceful proportions and a refined rim profile create a canvas that elevates every presentation with quiet authority.",
    heroImage: "/images/collection-baroness.jpg",
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Platinum", hex: "#E0DDD8" },
      { name: "Gold Rim", hex: "#C5A96A" },
    ],
    shapes: ["Round", "Oval"],
    products: [
      { name: "Dinner Plate 27cm", image: "/images/collection-baroness.jpg", sku: "BRN-DP27", dimensions: "Ø 27cm", material: "Fine Porcelain" },
      { name: "Dessert Plate 21cm", image: "/images/collection-baroness.jpg", sku: "BRN-DS21", dimensions: "Ø 21cm", material: "Fine Porcelain" },
      { name: "Soup Bowl 23cm", image: "/images/collection-baroness.jpg", sku: "BRN-SB23", dimensions: "Ø 23cm", material: "Fine Porcelain" },
      { name: "Teacup 200ml", image: "/images/collection-baroness.jpg", sku: "BRN-TC20", dimensions: "200ml", material: "Fine Porcelain" },
    ],
  },
  essence: {
    name: "Essence",
    description:
      "Essence distils form to its purest expression — minimal geometry and a weightless feel that lets the food take centre stage. Designed for forward-thinking hospitality brands seeking clarity in every detail.",
    heroImage: "/images/collection-essence.jpg",
    colors: [
      { name: "Pure White", hex: "#FFFFFF" },
      { name: "Bone", hex: "#F0EBE0" },
    ],
    shapes: ["Round", "Square", "Rectangular"],
    products: [
      { name: "Flat Plate 26cm", image: "/images/collection-essence.jpg", sku: "ESS-FP26", dimensions: "Ø 26cm", material: "Fine Porcelain" },
      { name: "Deep Plate 22cm", image: "/images/collection-essence.jpg", sku: "ESS-DP22", dimensions: "Ø 22cm", material: "Fine Porcelain" },
      { name: "Bowl 14cm", image: "/images/collection-essence.jpg", sku: "ESS-BW14", dimensions: "Ø 14cm", material: "Fine Porcelain" },
      { name: "Espresso Cup 90ml", image: "/images/collection-essence.jpg", sku: "ESS-EC09", dimensions: "90ml", material: "Fine Porcelain" },
    ],
  },
  beaulieu: {
    name: "Beaulieu",
    description:
      "Beaulieu merges French-inspired elegance with robust performance. Gently scalloped edges and a generous silhouette bring a sense of occasion to every cover — from intimate dining to grand banqueting.",
    heroImage: "/images/collection-beaulieu.jpg",
    colors: [
      { name: "Cream", hex: "#F5F0E5" },
      { name: "White", hex: "#FFFFFF" },
      { name: "Blue Rim", hex: "#8BA5B5" },
    ],
    shapes: ["Round", "Oval", "Coupe"],
    products: [
      { name: "Dinner Plate 28cm", image: "/images/collection-beaulieu.jpg", sku: "BLU-DP28", dimensions: "Ø 28cm", material: "Fine Porcelain" },
      { name: "Bread Plate 16cm", image: "/images/collection-beaulieu.jpg", sku: "BLU-BP16", dimensions: "Ø 16cm", material: "Fine Porcelain" },
      { name: "Cereal Bowl 18cm", image: "/images/collection-beaulieu.jpg", sku: "BLU-CB18", dimensions: "Ø 18cm", material: "Fine Porcelain" },
      { name: "Coffee Cup 280ml", image: "/images/collection-beaulieu.jpg", sku: "BLU-CC28", dimensions: "280ml", material: "Fine Porcelain" },
    ],
  },
};

const fallback = collectionsData.hampton;

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = typeof params.collection === "string" ? params.collection : "";
  const collection = collectionsData[slug] ?? { ...fallback, name: slug.charAt(0).toUpperCase() + slug.slice(1) };

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedShape, setSelectedShape] = useState(0);
  const [modalProduct, setModalProduct] = useState<(typeof collection.products)[number] | null>(null);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[292px] w-full bg-charcoal">
        <div className="relative z-10 mx-auto flex h-full max-w-[1366px] flex-col justify-end px-[160px] pb-[60px]">
          <div className="flex flex-col gap-[8px]">
            <Link
              href="/private-labels/customised"
              className="text-[14px] font-light text-porcelain/60 hover:text-porcelain transition-colors"
            >
              Customised Private Labels
            </Link>
            <h1 className="text-[40px] font-extralight leading-[46px] text-porcelain">
              {collection.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Product Detail Section */}
      <section className="bg-porcelain">
        <div className="mx-auto flex max-w-[1366px] items-start gap-[60px] px-[160px] py-[120px]">
          <div className="relative h-[503px] w-[515px] shrink-0 overflow-hidden bg-beige">
            <Image
              src={collection.heroImage}
              alt={collection.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-[30px] pt-[20px]">
            <h2 className="text-[32px] font-extralight leading-[40px] text-charcoal">
              {collection.name}
            </h2>
            <p className="text-[16px] font-light leading-[24px] text-charcoal">
              {collection.description}
            </p>

            {/* Colour Selector */}
            <div className="flex flex-col gap-[14px]">
              <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
                Colour
              </span>
              <div className="flex gap-[12px]">
                {collection.colors.map((color, i) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(i)}
                    className={`h-[36px] w-[36px] rounded-full border-2 cursor-pointer transition-all ${
                      selectedColor === i
                        ? "border-charcoal scale-110"
                        : "border-charcoal/20 hover:border-charcoal/40"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                  />
                ))}
              </div>
              <span className="text-[13px] font-light text-charcoal/50">
                {collection.colors[selectedColor].name}
              </span>
            </div>

            {/* Shape Selector */}
            <div className="flex flex-col gap-[14px]">
              <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
                Shape
              </span>
              <div className="flex gap-[10px]">
                {collection.shapes.map((shape, i) => (
                  <button
                    key={shape}
                    onClick={() => setSelectedShape(i)}
                    className={`cursor-pointer rounded-[5px] border px-[20px] py-[10px] text-[14px] font-light transition-all ${
                      selectedShape === i
                        ? "border-charcoal bg-charcoal text-porcelain"
                        : "border-charcoal/20 text-charcoal hover:border-charcoal/40"
                    }`}
                  >
                    {shape}
                  </button>
                ))}
              </div>
            </div>

            <Link href="/contact" className="btn-outline-dark mt-[10px] w-fit">
              Request Information
            </Link>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-beige-60">
        <div className="mx-auto max-w-[1366px] px-[160px] py-[120px]">
          <h2 className="mb-[60px] text-[32px] font-extralight leading-[40px] text-charcoal">
            Pieces in this collection
          </h2>
          <div className="grid grid-cols-4 gap-[20px]">
            {collection.products.map((product) => (
              <button
                key={product.sku}
                onClick={() => setModalProduct(product)}
                className="group flex cursor-pointer flex-col gap-[16px] text-left"
              >
                <div className="relative h-[240px] w-full overflow-hidden bg-beige">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="text-[16px] font-light leading-[24px] text-charcoal">
                  {product.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-beige">
        <div className="mx-auto max-w-[1366px] px-[160px] py-[100px]">
          <h2 className="mb-[60px] text-center text-[32px] font-extralight leading-[40px] text-charcoal">
            Contact
          </h2>
          <div className="flex items-start justify-center">
            <div className="flex flex-1 flex-col items-center gap-[12px] px-[40px]">
              <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
                Email
              </span>
              <a
                href="mailto:thorsten@attain2gain.com"
                className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
              >
                thorsten@attain2gain.com
              </a>
            </div>
            <div className="h-[60px] w-px bg-charcoal/20" />
            <div className="flex flex-1 flex-col items-center gap-[12px] px-[40px]">
              <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
                Mobile
              </span>
              <a
                href="tel:+4915123552379"
                className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
              >
                +4915123552379
              </a>
            </div>
            <div className="h-[60px] w-px bg-charcoal/20" />
            <div className="flex flex-1 flex-col items-center gap-[12px] px-[40px]">
              <span className="text-[14px] font-light uppercase tracking-[2px] text-charcoal/50">
                Website
              </span>
              <a
                href="https://www.attain2gain.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] font-light leading-[24px] text-charcoal hover:opacity-70 transition-opacity"
              >
                www.attain2gain.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProductModal
        isOpen={!!modalProduct}
        onClose={() => setModalProduct(null)}
        productName={modalProduct?.name ?? ""}
        collectionName={collection.name}
        imageSrc={modalProduct?.image ?? ""}
      />
    </>
  );
}
