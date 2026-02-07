import Image from "next/image";
import { model, type ModelCategory } from "@/lib/modelData";

const categoryLabels: Record<ModelCategory, string> = {
  editorial: "Editorial",
  runway: "Runway",
  commercial: "Commercial",
  beauty: "Beauty",
  lifestyle: "Lifestyle",
};

const categoryOrder: ModelCategory[] = [
  "editorial",
  "runway",
  "commercial",
  "beauty",
  "lifestyle",
];

export function PortfolioGrid() {
  return (
    <section className="page-section-wide space-y-10">
      <header className="space-y-4 page-section">
        <p className="eyebrow text-muted">Portfolio</p>
        <h1 className="font-display text-2xl sm:text-3xl tracking-tight">
          Editorial-first, image-led storytelling.
        </h1>
        <p className="max-w-xl text-sm text-muted">
          A curated selection of editorial, runway, commercial, beauty, and
          lifestyle work. Built for fullscreen viewing on desktop and mobile.
        </p>
      </header>

      <div className="space-y-10">
        {categoryOrder.map((category) => {
          const images = model.images.filter(
            (image) => image.category === category,
          );

          if (!images.length) return null;

          return (
            <section key={category} className="space-y-4">
              <header className="page-section flex items-baseline justify-between">
                <h2 className="text-sm font-medium text-foreground">
                  {categoryLabels[category]}
                </h2>
                <p className="text-[0.78rem] text-muted">
                  {images.length.toString().padStart(2, "0")} images
                </p>
              </header>

              <div className="grid gap-3 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-24 sm:grid-cols-3 md:grid-cols-4">
                {images.map((image) => (
                  <figure
                    key={image.id}
                    className={`relative overflow-hidden rounded-2xl border border-white/6 bg-black/40 shadow-[0_24px_80px_rgba(0,0,0,0.9)] ${
                      image.orientation === "landscape"
                        ? "sm:col-span-2"
                        : "sm:row-span-2"
                    }`}
                  >
                    <div className="relative h-64 sm:h-72 md:h-80">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover transition duration-700 ease-[0.16,1,0.3,1] hover:scale-[1.03]"
                        sizes="(min-width: 1024px) 25vw, 50vw"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-90" />
                    </div>
                    <figcaption className="absolute inset-x-3 bottom-3 flex justify-between text-[0.72rem] text-zinc-200">
                      <span className="line-clamp-1">{image.alt}</span>
                      <span className="uppercase tracking-[0.18em] text-zinc-400">
                        {categoryLabels[category]}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

