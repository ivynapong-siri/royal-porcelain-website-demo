"use client";

const categories = [
  "All",
  "Accessory",
  "Bowl",
  "Creamer",
  "Cup",
  "Jug",
  "Mug",
  "Plate",
  "Pot",
  "Saucer",
];

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryTabs({
  activeCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <div className="relative">
      <div className="flex items-center gap-[65px] px-[27px]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`relative pb-[10px] text-[16px] leading-[24px] transition-all duration-200 cursor-pointer whitespace-nowrap ${
              activeCategory === cat
                ? "font-normal text-charcoal"
                : "font-light text-charcoal/50 hover:text-charcoal/80"
            }`}
          >
            {cat}
            {activeCategory === cat && (
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-charcoal" />
            )}
          </button>
        ))}
      </div>
      <div className="h-[0.5px] w-full bg-charcoal/20" />
    </div>
  );
}
