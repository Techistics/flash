"use client";

import { useEffect, useState } from "react";
import { deals, formatPkr, toPkr } from "@/lib/data";
import { StarIcon } from "./Icons";
import SectionTitle from "./SectionTitle";

const START = ((120 * 24 + 2) * 60 + 12) * 60 + 10; // 120d 02h 12m 10s

function Countdown() {
  const [left, setLeft] = useState(START);

  useEffect(() => {
    const t = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const parts = [
    { v: Math.floor(left / 86400), l: "Days" },
    { v: Math.floor((left % 86400) / 3600), l: "Hours" },
    { v: Math.floor((left % 3600) / 60), l: "Mins" },
    { v: left % 60, l: "Secs" },
  ];

  return (
    <div className="flex gap-5 lg:gap-6">
      {parts.map((p) => (
        <div key={p.l} className="text-center">
          <p className="text-xl font-semibold lg:text-[28px]">
            {String(p.v).padStart(2, "0")}
          </p>
          <p className="text-[10px] text-black/60 lg:text-xs">{p.l}</p>
        </div>
      ))}
    </div>
  );
}

export default function Deals() {
  return (
    <section id="deals" className="scroll-mt-24 px-4 py-12 lg:px-[18px] lg:py-[110px]">
      <SectionTitle label="Special Offers" title="Today's Best Deals" />

      <div className="mt-10 grid gap-5 lg:mt-[56px] lg:grid-cols-2 lg:gap-[28px]">
        {deals.map((d) => (
          <article
            key={d.id}
            className="flex flex-col gap-4 border border-black/10 p-5 sm:flex-row sm:items-center lg:h-[524px] lg:p-8"
          >
            <div className="sm:w-[48%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.image} alt={d.name} className="w-full object-contain" />
              <div className="mt-3 flex gap-3 lg:ml-6 lg:gap-4">
                {d.swatches.map((s) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={s} src={s} alt="" className="h-8 w-8 object-contain lg:h-[60px] lg:w-[60px]" />
                ))}
              </div>
            </div>

            <div className="sm:flex-1">
              <p className="text-xs text-black/60 lg:text-sm">{d.brand}</p>
              <h3 className="mt-1 text-3xl font-bold lg:text-[44px] lg:leading-tight">{d.name}</h3>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-bold text-brand lg:text-[28px]">
                  {formatPkr(toPkr(d.priceUsd))}
                </span>
                <span className="text-xs text-black/50 line-through lg:text-sm">
                  {formatPkr(toPkr(d.oldPriceUsd))}
                </span>
              </p>
              <div className="mt-2 flex text-[#f5b301]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="mt-5 text-sm lg:mt-8 lg:text-base">Hurry Up sale ends in:</p>
              <div className="mt-3">
                <Countdown />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
