
"use client";

import { useState } from "react";
import { navLinks } from "@/lib/data";
import {
  CartIcon,
  ListIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50">
      {/* Main Navigation */}
      <div className="border-b border-white/[0.07] bg-[#0B1425]">
        <div className="container-x relative flex h-[64px] items-center justify-between lg:h-[82px]">

          {/* Logo */}
          <a
            href="/"
            className="text-[28px] font-bold tracking-tight text-white transition-colors hover:text-blue-300 lg:text-[34px]"
          >
            Flash<span className="text-blue-500">.</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 text-sm font-medium lg:flex">
            {navLinks.map((l, i) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className={`relative rounded-lg px-[18px] py-2.5 transition-all duration-300 ${
                  i === 0
                    ? "bg-blue-600/15 text-blue-400"
                    : "text-white/70 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {l}

                {i === 0 && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-blue-500" />
                )}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-5">

            {/* Cart */}
            <button
              aria-label="Cart"
              className="relative text-blue-400 transition-colors hover:text-white"
            >
              <CartIcon />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-semibold text-white ring-2 ring-[#0B1425]">
                0
              </span>
            </button>

            {/* Account */}
            <button
              aria-label="Account"
              className="hidden text-white/75 transition-colors hover:text-blue-400 sm:block"
            >
              <UserIcon />
            </button>

            {/* Mobile Menu */}
            <button
              className="text-white transition-colors hover:text-blue-400 lg:hidden"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {open && (
          <nav className="container-x flex flex-col gap-1 border-t border-white/10 bg-[#0B1425] py-4 text-sm lg:hidden">
            {navLinks.map((l, i) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 transition-colors ${
                  i === 0
                    ? "bg-blue-600/15 text-blue-400"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                {l}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Search and Categories Bar */}
      <div className="border-b border-white/[0.06] bg-[#080D19]">
        <div className="container-x flex h-[56px] items-center gap-3 lg:h-[72px] lg:gap-6">

          {/* Categories */}
          <button className="hidden h-[48px] w-[270px] shrink-0 items-center justify-between rounded-md border border-blue-400/20 bg-blue-600 px-6 text-xs font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:bg-blue-500 lg:flex">
            All Categories
            <ListIcon />
          </button>

          {/* Search */}
          <form
            className="flex h-10 flex-1 overflow-hidden rounded-md border border-white/10 bg-[#111C30] transition-colors focus-within:border-blue-500/60 lg:h-[48px] lg:max-w-[760px]"
            action="#"
          >
            <input
              placeholder="Search products..."
              className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/35"
            />

            <button
              type="submit"
              aria-label="Search"
              className="flex h-full w-12 items-center justify-center bg-blue-600 text-white transition-colors hover:bg-blue-500 lg:w-[60px]"
            >
              <SearchIcon />
            </button>
          </form>

          {/* Right Links */}
          <div className="ml-auto hidden items-center gap-4 text-xs font-medium text-white/65 lg:flex">
            <a
              href="#deals"
              className="transition-colors hover:text-blue-400"
            >
              Special Offer
            </a>

            <span className="h-4 w-px bg-white/15" />

            <a
              href="#"
              className="transition-colors hover:text-red-400"
            >
              Purchase Theme
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
