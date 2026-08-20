import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductCard } from "@/components/product-card";
import { featuredProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <div className="bg-ink">
      <section className="relative isolate min-h-[88vh] overflow-hidden">
        <Image
          src="/images/vyrn/background.png"
          alt="VYRN silver brand marks on a black graphic field"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/82 to-ink/18" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,5,0.15),rgba(5,5,5,0.72))]" aria-hidden="true" />

        <div className="vyrn-container relative z-10 flex min-h-[88vh] items-center py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-steel">Vision / Youth / Rebellion / New</p>
            <h1 className="metal-text mt-5 text-7xl font-black leading-none sm:text-8xl lg:text-[10rem]">VYRN</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-bone sm:text-lg">
              First-drop clothing built from black, silver, and the pressure to become something sharper.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="focus-ring inline-flex min-h-12 items-center justify-center border border-steel bg-steel px-6 text-sm font-black uppercase text-ink transition hover:bg-bone"
              >
                Shop the drop
              </Link>
              <Link
                href="/lookbook"
                className="focus-ring inline-flex min-h-12 items-center justify-center border border-white/20 bg-ink/70 px-6 text-sm font-black uppercase text-bone transition hover:border-steel"
              >
                View lookbook
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bone py-16 text-ink sm:py-20">
        <div className="vyrn-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase text-slate-600">Preview collection</p>
              <h2 className="mt-2 text-3xl font-black uppercase sm:text-4xl">First Drop</h2>
            </div>
            <Link href="/shop" className="focus-ring text-sm font-black uppercase text-ink underline underline-offset-4">
              Enter shop
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <div key={product.id} className="border border-ink/10 bg-ink p-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink py-16 sm:py-20">
        <div className="vyrn-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase text-steel">Lookbook preview</p>
            <h2 className="mt-3 text-3xl font-black uppercase text-bone sm:text-5xl">Built in the dark. Seen in silver.</h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-ash">
              The launch uniform starts with heavy black silhouettes, back-mark graphics, and a cold metallic signal.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-smoke">
              <Image
                src="/images/vyrn/model-1.png"
                alt="Model showing the back print of a black VYRN tee"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-smoke sm:translate-y-8">
              <Image
                src="/images/vyrn/model-2.png"
                alt="Two models wearing black VYRN tees in an editorial pose"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-smoke py-16 sm:py-20">
        <div className="vyrn-container grid gap-8 border border-white/10 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase text-steel">Drop list</p>
            <h2 className="mt-3 text-3xl font-black uppercase text-bone sm:text-5xl">Catch the next signal.</h2>
            <p className="mt-5 max-w-xl text-sm leading-6 text-ash">
              Join for launch timing, sizing notes, and order updates, or contact VYRN directly when you need a fit check.
            </p>
            <Link href="/contact" className="focus-ring mt-6 inline-flex min-h-12 items-center justify-center border border-white/20 px-6 text-sm font-black uppercase text-bone transition hover:border-steel">
              Contact VYRN
            </Link>
          </div>

          <div className="border border-white/10 bg-ink p-5 sm:p-6">
            <h2 className="text-sm font-black uppercase text-bone">Newsletter</h2>
            <p className="mt-3 mb-5 text-sm leading-6 text-ash">No fake checkout, no spam. Just drop timing and release notes.</p>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
