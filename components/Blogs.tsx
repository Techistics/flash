import { blogs } from "@/lib/data";
import { ChevronRightIcon } from "./Icons";
import SectionTitle from "./SectionTitle";

export default function Blogs() {
  return (
    <section id="blogs" className="container-x scroll-mt-24 py-12 lg:py-[80px]">
      <SectionTitle label="Blogs" title="Latest Blogs" />

      <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-[64px] lg:gap-[36px]">
        {blogs.map((b) => (
          <article
            key={b.title}
            className="overflow-hidden bg-white shadow-[0_2px_16px_rgba(0,0,0,0.09)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.image} alt={b.title} className="aspect-[1.5] w-full object-cover" />
            <div className="p-5 lg:px-[30px] lg:pb-[40px] lg:pt-[34px]">
              <p className="flex items-end gap-2 text-[10px] text-black/60 lg:gap-3 lg:text-sm">
                <span className="text-3xl font-semibold leading-none text-brand lg:text-[52px]">
                  {b.day}
                </span>
                <span>{b.month}</span>
                <span>By Admin</span>
                <span>2 comment</span>
              </p>
              <h3 className="mt-4 text-base font-semibold leading-snug lg:mt-6 lg:text-[23px]">{b.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-black/60 lg:mt-3 lg:text-base">{b.text}</p>
              <a href="#" className="mt-4 inline-flex items-center gap-1 text-xs font-medium lg:mt-7 lg:text-base">
                Read More <ChevronRightIcon />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
