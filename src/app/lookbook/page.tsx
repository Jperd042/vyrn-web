import Image from "next/image";

const lookbookImages = [
  {
    src: "/images/vyrn/model-1.png",
    alt: "Model wearing a black VYRN tee with the back graphic visible",
    label: "Back mark",
    className: "md:row-span-2"
  },
  {
    src: "/images/vyrn/model-2.png",
    alt: "Two models wearing black VYRN tees",
    label: "Launch fit",
    className: ""
  },
  {
    src: "/images/vyrn/brand-board.jpg",
    alt: "VYRN brand board with apparel and packaging details",
    label: "Drop system",
    className: ""
  },
  {
    src: "/images/vyrn/sample-logo.png",
    alt: "VYRN logo study in silver on black",
    label: "Signal study",
    className: "md:col-span-2"
  }
];

export default function LookbookPage() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="vyrn-container">
        <div className="grid gap-4">
          <p className="text-xs font-black uppercase text-steel">Editorial notes</p>
          <h1 className="text-5xl font-black uppercase text-bone sm:text-7xl">Lookbook</h1>
          <p className="max-w-2xl text-sm leading-6 text-ash">
            Black weight, silver signal, and launch visuals shaped for the first VYRN drop.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[18rem] gap-4 md:grid-cols-3 md:auto-rows-[20rem]">
          {lookbookImages.map((image, index) => (
            <figure key={image.src} className={`group relative overflow-hidden border border-white/10 bg-smoke ${image.className}`}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-ink/82 px-4 py-3 text-xs font-black uppercase text-bone">
                {image.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
