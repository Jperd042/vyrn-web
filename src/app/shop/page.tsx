import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export default function ShopPage() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="vyrn-container">
        <div className="grid gap-4 border-b border-white/10 pb-8">
          <p className="text-xs font-black uppercase text-steel">First collection</p>
          <h1 className="text-4xl font-black uppercase text-bone sm:text-6xl">Shop the drop</h1>
          <p className="max-w-2xl text-sm leading-6 text-ash">
            Preview the first VYRN pieces before live checkout opens. Product pages are ready for size, quantity, and checkout integration.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        ) : (
          <p className="mt-10 border border-white/10 bg-smoke p-6 text-sm font-bold text-ash">Collection is being prepared.</p>
        )}
      </div>
    </section>
  );
}
