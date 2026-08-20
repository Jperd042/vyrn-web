import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductBuyPanel } from "@/components/product-buy-panel";
import { VyrnImageFallback } from "@/components/vyrn-image-fallback";
import { getProductBySlug, products } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="bg-ink py-12 sm:py-16">
      <div className="vyrn-container grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(22rem,0.9fr)]">
        <div className="grid gap-4">
          {product.images.length > 0 ? (
            product.images.map((image, index) => (
              <div
                key={image.src}
                className={`relative overflow-hidden border border-white/10 bg-smoke ${
                  index === 0 ? "aspect-[4/5]" : "aspect-[5/4]"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))
          ) : (
            <div className="aspect-[4/5] overflow-hidden border border-white/10 bg-smoke">
              <VyrnImageFallback label={`${product.name} gallery coming soon`} />
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="grid gap-6">
            <div className="grid gap-4 border-b border-white/10 pb-6">
              <p className="text-xs font-black uppercase text-steel">{product.category}</p>
              <h1 className="text-4xl font-black uppercase text-bone sm:text-5xl">{product.name}</h1>
              <p className="text-sm font-bold uppercase text-ash">{product.fit}</p>
              <p className="text-base leading-7 text-ash">{product.description}</p>
            </div>

            <ProductBuyPanel product={product} />

            <section className="border border-white/10 bg-smoke p-5 sm:p-6">
              <h2 className="text-sm font-black uppercase text-bone">Care</h2>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-ash">
                {product.care.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-steel" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border border-white/10 bg-smoke p-5 sm:p-6">
              <h2 className="text-sm font-black uppercase text-bone">Order notes</h2>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-ash">
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-steel" aria-hidden="true" />
                  <span>Checkout is prepared for integration and is not collecting payment in this preview.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-steel" aria-hidden="true" />
                  <span>Shipping windows and courier options will be confirmed when live orders open.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-steel" aria-hidden="true" />
                  <span>For sizing or order questions before launch, contact VYRN through the contact page.</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
