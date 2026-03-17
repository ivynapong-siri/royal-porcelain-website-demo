import Image from "next/image";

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
  return (
    <button
      onClick={onClick}
      className="group flex flex-col text-left cursor-pointer"
    >
      <div className="relative h-[307px] w-full overflow-hidden bg-beige">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-[20px] transition-transform duration-500 group-hover:scale-105"
        />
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
