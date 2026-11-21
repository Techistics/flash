import { categories } from "@/lib/data";

// Each tile is a pre-composed image (product + label + BROWSE button), made clickable.
export default function CategoryGrid() {
  return (
    <section className="container-x py-3 lg:py-[22px]">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-6">
        {categories.map((c) => (
          <a
            key={c.title}
            href={c.href}
            aria-label={c.label}
            className={`group relative block h-[170px] overflow-hidden rounded-[22px] sm:h-[260px] lg:h-[368px] ${c.span} ${
              c.span.includes("6") ? "col-span-2" : ""
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt={c.label}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
