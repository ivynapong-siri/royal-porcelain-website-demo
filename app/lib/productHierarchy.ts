function toSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export interface Collection {
  name: string;
  slug: string;
  image: string;
}

export interface Material {
  name: string;
  slug: string;
  image: string;
  description: string;
  collections: Collection[];
}

const collectionNames = ["Essence", "Hampton", "Atelier", "Baroness", "Beaulieu"];

const collectionImages: Record<string, string> = {
  essence: "/images/collection-essence.jpg",
  hampton: "/images/collection-hampton.jpg",
  atelier: "/images/collection-atelier.jpg",
  baroness: "/images/collection-baroness.jpg",
  beaulieu: "/images/collection-beaulieu.jpg",
};

function buildCollections(): Collection[] {
  return collectionNames.map((name) => {
    const slug = toSlug(name);
    return {
      name,
      slug,
      image: collectionImages[slug] || "/images/hospitality-tableware.jpg",
    };
  });
}

export const materials: Material[] = [
  {
    name: "Porcelain",
    slug: "porcelain",
    image: "/images/material-porcelain-1.jpg",
    description:
      "Renowned for its strength and translucency, our porcelain is crafted from the finest kaolin clay.",
    collections: buildCollections(),
  },
  {
    name: "Bone China",
    slug: "bone-china",
    image: "/images/material-porcelain-2.jpg",
    description:
      "Delicate yet durable, bone china offers a warm ivory tone and exceptional lightweight elegance.",
    collections: buildCollections(),
  },
  {
    name: "Fine China",
    slug: "fine-china",
    image: "/images/hospitality-tableware.jpg",
    description:
      "A versatile material combining refined aesthetics with professional-grade resilience.",
    collections: buildCollections(),
  },
  {
    name: "Maxadura",
    slug: "maxadura",
    image: "/images/expertise-hospitality.jpg",
    description:
      "Our most resilient material, engineered for high-volume hospitality environments without sacrificing beauty.",
    collections: buildCollections(),
  },
];

export function getMaterial(slug: string): Material | undefined {
  return materials.find((m) => m.slug === slug);
}

export function getCollection(
  materialSlug: string,
  collectionSlug: string
): { material: Material; collection: Collection } | undefined {
  const material = getMaterial(materialSlug);
  if (!material) return undefined;
  const collection = material.collections.find((c) => c.slug === collectionSlug);
  if (!collection) return undefined;
  return { material, collection };
}

export function getAllParams(): { material: string; collection: string }[] {
  return materials.flatMap((m) =>
    m.collections.map((c) => ({
      material: m.slug,
      collection: c.slug,
    }))
  );
}
