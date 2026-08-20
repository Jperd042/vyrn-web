export type ProductStatus = "available" | "preview" | "sold-out";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  currency: "PHP";
  status: ProductStatus;
  description: string;
  images: ProductImage[];
  sizes: string[];
  fit: string;
  care: string[];
  category: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "vyrn-origin-mark-tee",
    slug: "origin-mark-tee",
    name: "Origin Mark Tee",
    price: 1299,
    currency: "PHP",
    status: "preview",
    description: "A heavyweight black tee carrying the VYRN mark across the back and chest. Built around Vision, Youth, Rebellion, New.",
    images: [
      { src: "/images/vyrn/model-1.png", alt: "Model wearing the black VYRN Origin Mark Tee from the back" },
      { src: "/images/vyrn/model-2.png", alt: "Two models wearing the black VYRN Origin Mark Tee" },
      { src: "/images/vyrn/brand-board.jpg", alt: "VYRN brand board showing logo, tee, tag, and packaging" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Boxy streetwear fit",
    care: ["Cold wash inside out", "Hang dry only", "Do not dry clean", "Do not iron over print"],
    category: "Tees",
    featured: true
  },
  {
    id: "vyrn-silver-sigil-tee",
    slug: "silver-sigil-tee",
    name: "Silver Sigil Tee",
    price: 1299,
    currency: "PHP",
    status: "preview",
    description: "A monochrome tee concept focused on the sharp silver VYRN sigil and minimal front mark.",
    images: [
      { src: "/images/vyrn/brand-board.jpg", alt: "VYRN tee and packaging brand board" },
      { src: "/images/vyrn/sample-logo.png", alt: "Silver VYRN logo breakdown on black" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Regular relaxed fit",
    care: ["Cold wash inside out", "Hang dry only", "Do not bleach", "Steam gently away from print"],
    category: "Tees",
    featured: true
  },
  {
    id: "vyrn-archive-tote",
    slug: "archive-tote",
    name: "Archive Tote",
    price: 899,
    currency: "PHP",
    status: "preview",
    description: "A black carry piece using the VYRN mark and launch packaging language from the first brand board.",
    images: [
      { src: "/images/vyrn/brand-board.jpg", alt: "VYRN tote and packaging detail in black and silver" },
      { src: "/images/vyrn/background.png", alt: "VYRN graphic background with silver marks" }
    ],
    sizes: ["OS"],
    fit: "One size",
    care: ["Spot clean with damp cloth", "Air dry flat", "Do not machine wash"],
    category: "Accessories",
    featured: false
  }
];

export const featuredProducts = products.filter((product) => product.featured);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(product: Product) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0
  }).format(product.price);
}
