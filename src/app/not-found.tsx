import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="vyrn-container grid min-h-[50vh] content-center gap-6">
        <p className="text-xs font-black uppercase text-steel">404</p>
        <h1 className="text-4xl font-black uppercase text-bone sm:text-6xl">Signal not found</h1>
        <p className="max-w-md text-sm leading-6 text-ash">
          This route is outside the current drop map. Head back to the shop to reconnect with the collection.
        </p>
        <Link
          href="/shop"
          className="focus-ring inline-flex min-h-12 w-fit items-center justify-center border border-steel bg-steel px-6 text-sm font-black uppercase text-ink transition hover:bg-bone"
        >
          Back to shop
        </Link>
      </div>
    </section>
  );
}
