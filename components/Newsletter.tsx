import { PlaneIcon } from "./Icons";

export default function Newsletter() {
  return (
    <section className="mt-8 bg-black py-6 text-white lg:mt-[40px] lg:h-[147px] lg:py-0">
      <div className="container-x flex h-full flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <PlaneIcon />
          <div>
            <h3 className="text-lg font-semibold lg:text-[22px]">Signup for Newsletter</h3>
            <p className="text-xs text-white/80 lg:text-sm">
              We&apos;ll never share your email address with a third party
            </p>
          </div>
        </div>

        <form
          action="#"
          className="flex w-full gap-1 rounded-sm border-2 border-brand bg-white p-1 lg:h-[64px] lg:w-[762px]"
        >
          <input
            type="email"
            placeholder="Enter Your E-mail"
            className="min-w-0 flex-1 px-3 text-sm text-black outline-none placeholder:text-black/70"
          />
          <button
            type="submit"
            className="bg-brand px-5 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:bg-brand-dark lg:px-8"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
