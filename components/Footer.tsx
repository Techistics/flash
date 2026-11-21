import { footerPages, footerSections, gallery } from "@/lib/data";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "./Icons";

function Links({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-base font-semibold lg:text-xl">{title}</h4>
      <span className="mt-2 block h-0.5 w-8 bg-brand" />
      <ul className="mt-6 space-y-4 text-sm text-black/70">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="flex items-center gap-2 hover:text-brand">
              <ArrowRightIcon className="text-brand" /> {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-8 lg:py-[64px]">
        <div>
          <a href="/" className="text-[34px] font-bold tracking-tight lg:text-[44px]">
            Flash.
          </a>
          <p className="mt-4 max-w-[330px] text-sm leading-relaxed text-black/80">
            With over a decade of experience, we are proud to deliver innovative
            products to clients around the globe.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-black/70">
            <li className="flex items-center gap-3">
              <PinIcon className="text-brand" /> 256 Interior the good, New York.
            </li>
            <li className="flex items-center gap-3">
              <MailIcon className="text-brand" /> flash@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="text-brand" /> 1-800-985-357
            </li>
          </ul>
        </div>

        <Links title="Sections" links={footerSections} />
        <Links title="Pages" links={footerPages} />

        <div>
          <h4 className="text-base font-semibold lg:text-xl">Gallery</h4>
          <span className="mt-2 block h-0.5 w-8 bg-brand" />
          <div className="mt-6 grid max-w-[370px] grid-cols-3 gap-2">
            {gallery.map((g) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={g} src={g} alt="" className="aspect-[1.1] w-full object-cover" />
            ))}
          </div>
        </div>
      </div>

      <div className="relative bg-brand px-10 py-4 text-center text-[11px] text-white lg:py-[18px] lg:text-xs">
        <a
          href="#home"
          aria-label="Back to top"
          className="absolute left-4 top-1/2 -translate-y-1/2"
        >
          <ArrowUpIcon />
        </a>
        © Copyright - <b>Flash</b> | Designed by <b>Nextflow</b> - License Powered by{" "}
        <b>Webflow</b>
      </div>
    </footer>
  );
}
