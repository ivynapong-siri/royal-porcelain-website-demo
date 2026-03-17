"use client";

import Image from "next/image";
import { useEffect, useCallback, useState } from "react";
import type { Product } from "./ProductCard";
import { useWishlist } from "../../context/WishlistContext";

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  collectionName: string;
}

export default function ProductModal({
  isOpen,
  onClose,
  product,
  collectionName,
}: ProductModalProps) {
  const [activeThumb, setActiveThumb] = useState(0);
  const { toggleItem, isInWishlist } = useWishlist();

  const wishlisted = product ? isInWishlist(product.id) : false;

  const handleWishlistToggle = () => {
    if (!product) return;
    toggleItem({
      id: product.id,
      name: product.name,
      sku: product.sku,
      dimensions: product.dimensions,
      image: product.image,
      category: product.category,
      material: product.material,
      collection: collectionName,
    });
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !product) return null;

  const thumbnails = [product.image, product.image, product.image, product.image];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div
        className="relative flex h-[70vh] w-[1117px] overflow-hidden bg-porcelain transition-all duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-[20px] top-[17px] z-10 flex h-[39px] w-[39px] items-center justify-center cursor-pointer"
          aria-label="Close modal"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <line x1="1" y1="1" x2="19" y2="19" stroke="#1a1a1a" strokeWidth="1" />
            <line x1="19" y1="1" x2="1" y2="19" stroke="#1a1a1a" strokeWidth="1" />
          </svg>
        </button>

        {/* Left column — images */}
        <div className="flex flex-col pl-[43px] pt-[46px]">
          <div className="relative h-[calc(70vh-200px)] w-[497px] overflow-hidden bg-beige">
            <Image
              src={thumbnails[activeThumb]}
              alt={product.name}
              fill
              className="object-contain p-[20px]"
            />
          </div>

          <div className="mt-[10px] flex gap-[12px]">
            {thumbnails.map((thumb, i) => (
              <button
                key={i}
                onClick={() => setActiveThumb(i)}
                className={`relative h-[115px] w-[115px] overflow-hidden cursor-pointer border ${
                  activeThumb === i ? "border-charcoal" : "border-charcoal/10"
                } bg-beige`}
              >
                <Image
                  src={thumb}
                  alt={`${product.name} view ${i + 1}`}
                  fill
                  className="object-contain p-[8px]"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right column — details */}
        <div className="ml-[22px] flex flex-col overflow-y-auto pt-[75px] pr-[40px]">
          <div className="inline-flex w-fit items-center border border-charcoal/20 px-[12px] py-[6px] rounded-[2px]">
            <span className="text-[12px] font-light tracking-[1px] text-charcoal">
              {collectionName} Collection
            </span>
          </div>

          <h2 className="mt-[22px] text-[40px] font-extralight leading-[46px] text-charcoal">
            {product.name}
          </h2>

          {/* Information & Dimensions */}
          <div className="mt-[45px]">
            <h3 className="text-[22px] font-extralight leading-[38px] text-charcoal">
              Information &amp; Dimensions
            </h3>
            <div className="mt-[15px] h-[0.5px] w-full bg-charcoal/20" />

            <div className="mt-[15px] flex gap-[88px]">
              <div className="flex flex-col gap-[10px] text-[14px] font-light leading-[24px] text-charcoal/50">
                <span>SKU</span>
                <span>Material</span>
                <span>Length</span>
                <span>Height</span>
                <span>Rim</span>
                <span>Product code</span>
              </div>
              <div className="flex flex-col gap-[10px] text-[14px] font-light leading-[24px] text-charcoal">
                <span>{product.sku}</span>
                <span>{product.material}</span>
                <span>{product.length}</span>
                <span>{product.height}</span>
                <span>{product.rim}</span>
                <span>{product.productCode}</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-[40px] flex gap-[7px]">
            <button
              onClick={handleWishlistToggle}
              className="flex h-[63px] w-[259px] items-center justify-center gap-[10px] border border-charcoal/20 transition-all hover:opacity-70 cursor-pointer"
            >
              <svg width="15" height="13" viewBox="0 0 15 13" fill="none">
                <path
                  d="M7.5 12L1.5 6.5C0 5 0 2.5 1.5 1.5C3 0.5 5 0.5 6.5 2L7.5 3L8.5 2C10 0.5 12 0.5 13.5 1.5C15 2.5 15 5 13.5 6.5L7.5 12Z"
                  stroke="#1a1a1a"
                  strokeWidth="0.8"
                  fill={wishlisted ? "#1A1A1A" : "none"}
                />
              </svg>
              <span className="text-[13px] font-light text-charcoal">
                {wishlisted ? "Added to Wishlist" : "Add to Wishlist"}
              </span>
            </button>
            <a href="/contact" className="flex h-[63px] w-[229px] items-center justify-center gap-[10px] border border-charcoal/20 transition-opacity hover:opacity-70 cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M18 14v4H2v-4M5 8l5 5 5-5M10 2v11" stroke="#1a1a1a" strokeWidth="0.8" />
              </svg>
              <span className="text-[13px] font-light text-charcoal">
                Contact us
              </span>
            </a>
          </div>

          {/* Download Catalogue */}
          <button className="mt-[20px] flex h-[63px] w-full items-center justify-center gap-[10px] border border-charcoal/20 transition-opacity hover:opacity-70 cursor-pointer">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
              <path d="M8.5 1v11M4 8.5l4.5 4.5L13 8.5M2 14.5h13" stroke="#1a1a1a" strokeWidth="0.8" />
            </svg>
            <span className="text-[13px] font-light text-charcoal">
              Download Catalogue
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
