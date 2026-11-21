import { testimonials } from "@/lib/data";
import { StarIcon } from "./Icons";
import SectionTitle from "./SectionTitle";

export default function Testimonials() {
  return (
    <section id="reviews" className="container-x scroll-mt-24 py-12 lg:py-[80px]">
      <SectionTitle label="Testimonials" title="Our Testimonials" />

      <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-[56px] lg:gap-[26px] lg:px-[16px]">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="flex flex-col items-center rounded-sm bg-white px-6 py-8 text-center shadow-[0_2px_14px_rgba(0,0,0,0.08)] lg:min-h-[435px] lg:px-[34px] lg:pb-[48px] lg:pt-[56px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.avatar} alt={t.name} className="h-16 w-16 rounded-full object-cover lg:h-[98px] lg:w-[98px]" />
            <h3 className="mt-3 text-sm font-semibold lg:mt-4 lg:text-lg">{t.name}</h3>
            <div className="mt-1 flex text-[#f5b301] lg:mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-black/70 lg:mt-7 lg:text-[15px] lg:leading-[1.7]">{t.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-1.5 lg:mt-[52px]">
        <span className="h-1 w-6 rounded-full bg-brand" />
        <span className="h-1 w-1 rounded-full bg-brand" />
      </div>
    </section>
  );
}
