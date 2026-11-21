import { formatPkr, products, toPkr } from "@/lib/data";
import SectionTitle from "./SectionTitle";

export default function Products() {
  return (
    <section id="products" className="container-x scroll-mt-24 py-12 lg:py-[80px]">
      <SectionTitle label="Products" title="Trendy Products" />

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[56px] lg:grid-cols-4 lg:gap-[34px]">
        {products.map((p) => (
          <article
            key={p.id}
            className="rounded-sm border border-black/[0.06] bg-white p-3 text-center shadow-[0_2px_12px_rgba(0,0,0,0.07)] transition hover:shadow-[0_6px_22px_rgba(0,0,0,0.12)] lg:p-[18px]"
          >
            <div className="aspect-[1.09] overflow-hidden bg-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
            </div>
            <h3 className="mt-4 text-base font-semibold lg:mt-5 lg:text-[19px]">{p.name}</h3>
            <p className="mt-1 text-xs text-black/60 lg:mt-2 lg:text-sm">{p.type}</p>
            <p className="mt-1.5 text-xs font-medium text-brand lg:mt-2.5 lg:text-sm">
              {formatPkr(toPkr(p.priceUsd))}
            </p>
            <p className="mx-auto mt-2 max-w-[300px] text-[11px] leading-relaxed text-black/60 lg:mt-3 lg:max-w-[290px] lg:pb-3 lg:text-[13px] lg:leading-[1.6]">
              {p.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
