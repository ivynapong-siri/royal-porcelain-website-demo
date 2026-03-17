"use client";

import Image from "next/image";
import { use, useState, useMemo } from "react";
import HeroSection from "../../../components/HeroSection";
import CategoryTabs from "../../../components/hospitality/CategoryTabs";
import ProductCard from "../../../components/hospitality/ProductCard";
import ProductModal from "../../../components/hospitality/ProductModal";
import type { Product } from "../../../components/hospitality/ProductCard";

const existingImages = [
  "/images/hospitality-collection-essence.jpg",
  "/images/hospitality-collection-atelier.jpg",
  "/images/hospitality-collection-hampton.jpg",
  "/images/hospitality-collection-baroness.jpg",
  "/images/hospitality-collection-beaulieu.jpg",
  "/images/material-porcelain-1.jpg",
  "/images/material-porcelain-2.jpg",
  "/images/hospitality-tableware.jpg",
  "/images/about-bowl.jpg",
  "/images/heritage-craft.jpg",
  "/images/expertise-hospitality.jpg",
  "/images/expertise-retail.jpg",
];

const collectionImages = [
  "/images/hospitality-collection-essence.jpg",
  "/images/hospitality-collection-atelier.jpg",
  "/images/hospitality-collection-hampton.jpg",
  "/images/hospitality-collection-baroness.jpg",
  "/images/hospitality-collection-beaulieu.jpg",
  "/images/material-porcelain-1.jpg",
  "/images/material-porcelain-2.jpg",
  "/images/hospitality-tableware.jpg",
  "/images/about-bowl.jpg",
];

const products: Product[] = [
  { id: "p1", name: "Signature plate", sku: "P7801", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[0], category: "Plate", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7801" },
  { id: "p2", name: "Wing plate", sku: "P7805", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[1], category: "Plate", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7805" },
  { id: "p3", name: "Coupe plate", sku: "P7810", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[2], category: "Plate", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7810" },
  { id: "p4", name: "Coupe bowl", sku: "P7830", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[3], category: "Bowl", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7830" },
  { id: "p5", name: "Wing bowl", sku: "P7801", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[4], category: "Bowl", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7801" },
  { id: "p6", name: "Low bowl", sku: "P7805", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[5], category: "Bowl", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7805" },
  { id: "p7", name: "Noodle bowl", sku: "P7810", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[6], category: "Bowl", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7810" },
  { id: "p8", name: "Coupe bowl", sku: "P7830", dimensions: "28.5 x 2.8 x 5.75 cm (2 1/4'')", image: existingImages[7], category: "Bowl", material: "Porcelain", length: '11.22"', height: '1.10"', rim: '2 1/4"', productCode: "P7830" },
  { id: "p9", name: "Coffee cup", sku: "P7840", dimensions: "8.5 x 6.2 x 6.0 cm (3 1/4'')", image: existingImages[8], category: "Cup", material: "Porcelain", length: '3.35"', height: '2.44"', rim: '3 1/4"', productCode: "P7840" },
  { id: "p10", name: "Tea cup", sku: "P7845", dimensions: "9.0 x 5.8 x 6.5 cm (3 1/2'')", image: existingImages[9], category: "Cup", material: "Porcelain", length: '3.54"', height: '2.28"', rim: '3 1/2"', productCode: "P7845" },
  { id: "p11", name: "Creamer jug", sku: "P7850", dimensions: "12.0 x 7.5 x 8.0 cm", image: existingImages[10], category: "Creamer", material: "Porcelain", length: '4.72"', height: '2.95"', rim: "-", productCode: "P7850" },
  { id: "p12", name: "Saucer", sku: "P7860", dimensions: "15.0 x 1.5 cm", image: existingImages[11], category: "Saucer", material: "Porcelain", length: '5.91"', height: '0.59"', rim: "-", productCode: "P7860" },
];

const ITEMS_PER_PAGE = 8;

function capitalize(s: string): string {
  return s
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function CollectionDetailPage({
  params,
}: {
  params: Promise<{ material: string; collection: string }>;
}) {
  const { material, collection } = use(params);
  const materialName = capitalize(material);
  const collectionName = capitalize(collection);

  const [activeCategory, setActiveCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  return (
    <>
      <HeroSection
        backgroundImage="/images/hero-hospitality.jpg"
        title={collectionName}
        subtitle={materialName}
        height="h-[617px]"
      />

      {/* Collection info + product collage */}
      <section className="relative bg-beige">
        <div className="mx-auto flex max-w-[1366px] min-h-[711px]">
          <div className="flex flex-col justify-center pl-[176px] py-[100px] pr-[60px]">
            <h2 className="text-[40px] font-extralight leading-[46px] text-charcoal">
              {collectionName}
            </h2>
            <p className="mt-[12px] text-[20px] font-light leading-[26px] text-charcoal/50">
              {materialName}
            </p>
            <p className="mt-[60px] text-[16px] font-light leading-[24px] text-charcoal/70 max-w-[326px]">
              Lorem Ipsum has been the industry&apos;s standard dummy text ever
              since the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book.
            </p>
          </div>

          <div className="ml-auto grid grid-cols-3 gap-[14px] py-[130px] pr-[74px]">
            {collectionImages.map((img, i) => (
              <div
                key={i}
                className="relative h-[142px] w-[154px] overflow-hidden bg-porcelain"
              >
                <Image
                  src={img}
                  alt={`Collection preview ${i + 1}`}
                  fill
                  className="object-contain p-[10px]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category tabs + Product grid */}
      <section className="mx-auto max-w-[1366px] px-[74px] pt-[80px] pb-[60px] overflow-hidden">
        <div className="px-[113px]">
          <CategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        <div className="mt-[59px] grid grid-cols-4 gap-x-[17px] gap-y-[35px]">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => handleProductClick(product)}
            />
          ))}
        </div>

        {hasMore && (
          <div className="mt-[60px] flex justify-center">
            <button
              onClick={() =>
                setVisibleCount((prev) => prev + ITEMS_PER_PAGE)
              }
              className="btn-outline-dark"
            >
              Load More
            </button>
          </div>
        )}
      </section>

      <ProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        product={selectedProduct}
        collectionName={collectionName}
      />
    </>
  );
}
