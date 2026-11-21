export default function SaleBanner() {
  return (
    <section className="px-4 pb-6 pt-14 lg:px-[18px] lg:pb-[100px] lg:pt-[170px]">
      <div className="relative flex min-h-[560px] flex-col justify-between gap-8 rounded-[18px] bg-brand p-8 text-white lg:h-[687px] lg:flex-row lg:items-center lg:px-[60px]">
        {/* watch cut-out pokes out of the top edge */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sale-watch.png"
          alt="Smart watch"
          className="absolute left-1/2 top-[-60px] w-[300px] -translate-x-1/2 sm:w-[380px] lg:top-[-83px] lg:w-[26%] lg:max-w-[500px]"
        />

        <div className="relative z-10 pt-52 lg:pt-0">
          <p className="text-lg lg:text-[22px]">20% Off</p>
          <h2
            className="mt-3 font-extrabold uppercase leading-[0.98]"
            style={{ fontSize: "clamp(56px, 7.6vw, 146px)" }}
          >
            Happy
            <br />
            Hours
          </h2>
          <p className="mt-4 text-sm lg:text-lg">20 Oct To 1 Nov</p>
        </div>

        <div className="relative z-10 lg:mr-[2%] lg:w-[24%]">
          <p className="text-sm lg:text-lg">Beast Solo Air</p>
          <h3
            className="mt-1 font-semibold leading-tight"
            style={{ fontSize: "clamp(32px, 3.2vw, 62px)" }}
          >
            Summer Sale
          </h3>
          <p className="mt-3 max-w-[380px] text-sm leading-relaxed lg:text-lg">
            Company that&apos;s grown from 270 to 480 employees in the last 12 months.
          </p>
        </div>
      </div>
    </section>
  );
}
