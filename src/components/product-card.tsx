import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { VyrnImageFallback } from "@/components/vyrn-image-fallback";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

const statusLabels: Record<Product["status"], string> = {
  available: "Available",
  preview: "Preview",
  "sold-out": "Sold out"
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const primaryImage = product.images[0];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="focus-ring group block"
      aria-label={`${product.name} - ${formatPrice(product)}`}
    >
      <article className="grid gap-4">
        <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-smoke">
          {primaryImage ? (
            <Image
              src={primaryImage.src}
              alt={primaryImage.alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <VyrnImageFallback label={`${product.name} image coming soon`} />
          )}
          <span className="absolute left-3 top-3 border border-white/15 bg-ink/85 px-3 py-1 text-[0.65rem] font-black uppercase text-bone">
            {statusLabels[product.status]}
          </span>
        </div>
        <div className="grid gap-2">
          <h2 className="text-base font-black uppercase text-bone">{product.name}</h2>
          <p className="text-sm font-bold text-steel">{formatPrice(product)}</p>
        </div>
      </article>
    </Link>
  );
}
