
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#080D19] px-4 py-1 lg:px-[18px]"
    >
      <div
        className="relative isolate h-[460px] overflow-hidden rounded-[18px]
        border border-white/[0.07] bg-[#0B1220]
        sm:h-[580px] lg:h-[46vw] lg:max-h-[820px]"
        style={{
          background: `
            radial-gradient(
              ellipse at 76% 48%,
              rgba(30, 91, 190, 0.23),
              transparent 34%
            ),
            radial-gradient(
              ellipse at 95% 12%,
              rgba(185, 45, 57, 0.10),
              transparent 30%
            ),
            linear-gradient(
              120deg,
              #090E18 0%,
              #111C2D 55%,
              #0A101D 100%
            )
          `,
        }}
      >
        {/* Subtle background texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "65px 65px",
            maskImage:
              "linear-gradient(to right, transparent, black)",
          }}
        />

        {/* Focused blue studio lighting */}
        <div
          className="pointer-events-none absolute right-[8%] top-[10%]
          h-[75%] w-[55%] rounded-full blur-[85px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(37,99,235,0.28), rgba(30,64,175,0.09) 48%, transparent 72%)",
          }}
        />

        {/* Subtle red accent light */}
        <div
          className="pointer-events-none absolute right-[-5%] top-[20%]
          h-[50%] w-[25%] rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(220,38,38,0.13), transparent 70%)",
          }}
        />

        {/* Product spotlight ring */}
        <div
          className="pointer-events-none absolute right-[12%] top-[13%]
          aspect-square w-[43%] rounded-full border border-blue-300/[0.10]"
        />

        {/* Background typography */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[7%]
          left-[5%] select-none whitespace-nowrap
          font-black leading-none tracking-[-0.065em]
          text-[#6687B9]/[0.13] lg:left-[8%]"
          style={{
            fontSize: "clamp(75px, 13vw, 240px)",
          }}
        >
          HEADPHONE
        </span>

        {/* Animated product */}
        <motion.img
          src="/images/hero-headphone.png"
          alt="Beats Solo wireless headphone"
          className="absolute right-[3%] top-[12%] z-[3]
          h-[68%] w-auto max-w-[58%] object-contain
          sm:right-[7%] sm:h-[75%]
          lg:right-[9%] lg:top-[8%] lg:h-[82%]"
          initial={{ opacity: 0, y: 25, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: [0, -13, 0, 13, 0],
            rotate: [0, 1.2, 0, -1.2, 0],
            rotateY: [0, -3, 0, 3, 0],
            scale: 1,
          }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 1 },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotate: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotateY: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          style={{
            transformStyle: "preserve-3d",
            transformPerspective: 1000,
            filter:
              "drop-shadow(0 28px 32px rgba(0,0,0,0.55)) drop-shadow(0 0 18px rgba(59,130,246,0.18))",
            willChange: "transform",
          }}
        />

        {/* Left content */}
        <div
          className="relative z-10 px-6 pt-[18%]
          sm:px-10 sm:pt-[14%]
          lg:ml-[8%] lg:px-0 lg:pt-[12%]"
        >
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-blue-500" />
            <p className="text-[10px] font-semibold uppercase
            tracking-[0.25em] text-blue-300 sm:text-xs">
              Signature Audio Collection
            </p>
          </div>

          <p
            className="font-medium tracking-wide text-white/65"
            style={{
              fontSize: "clamp(14px, 1.15vw, 20px)",
            }}
          >
            Beats Solo
          </p>

          <h1
            className="mt-3 max-w-[500px] font-bold
            leading-[0.98] tracking-[-0.055em] text-white"
            style={{
              fontSize: "clamp(48px, 5.5vw, 100px)",
            }}
          >
            Sound.
            <br />
            Without
            <br />
            Limits<span className="text-blue-500">.</span>
          </h1>

          <p className="mt-5 max-w-[300px] text-xs leading-6
          text-white/50 sm:text-sm">
            Experience immersive sound, premium comfort
            and wireless freedom designed around you.
          </p>

          {/* CTA */}
          <a
            href="#products"
            className="group mt-7 inline-flex items-center gap-5
            rounded-md bg-blue-600 px-6 py-3.5
            text-[10px] font-bold uppercase tracking-[0.14em]
            text-white transition-all duration-300
            hover:bg-blue-500 hover:shadow-[0_0_25px_rgba(37,99,235,0.3)]"
          >
            Explore Collection

            <span className="text-base transition-transform
            duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Product label */}
        <div className="absolute bottom-[8%] right-[5%]
        z-10 hidden items-center gap-3 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400
          shadow-[0_0_10px_#3B82F6]" />
          <span className="text-[9px] font-semibold uppercase
          tracking-[0.22em] text-white/40">
            Premium Wireless Audio
          </span>
        </div>

      </div>
    </section>
  );
}
