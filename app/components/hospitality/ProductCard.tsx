"use client";

import Image from "next/image";
import { useWishlist } from "../../context/WishlistContext";

export interface Product {
  id: string;
  name: string;
  sku: string;
  dimensions: string;
  image: string;
  category: string;
  material: string;
  length: string;
  height: string;
  rim: string;
  productCode: string;
}

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const { isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col text-left cursor-pointer"
    >
      <div className="relative h-[307px] w-full overflow-hidden bg-beige">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-[20px] transition-transform duration-500 group-hover:scale-105"
        />
        {wishlisted && (
          <div className="absolute top-[12px] right-[12px] z-10">
            <svg width="18" height="16" viewBox="0 0 15 13" fill="#1A1A1A">
              <path
                d="M7.5 12L1.5 6.5C0 5 0 2.5 1.5 1.5C3 0.5 5 0.5 6.5 2L7.5 3L8.5 2C10 0.5 12 0.5 13.5 1.5C15 2.5 15 5 13.5 6.5L7.5 12Z"
                stroke="#1A1A1A"
                strokeWidth="0.5"
              />
            </svg>
          </div>
        )}
      </div>
      <h3 className="mt-[15px] text-[20px] font-light leading-[28px] text-charcoal">
        {product.name}
      </h3>
      <p className="mt-[4px] text-[14px] font-light leading-[24px] text-charcoal/50">
        {product.sku} {product.dimensions}
      </p>
    </button>
  );
}
