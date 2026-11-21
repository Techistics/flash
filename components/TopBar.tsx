
import { FREE_SHIPPING_PKR, formatPkr } from "@/lib/data";

export default function TopBar() {
  return (
    <div className="relative overflow-hidden border-b border-blue-400/20 bg-[#0B1425] px-4 py-[13px] text-center text-[10px] font-medium uppercase tracking-[0.13em] text-white/85 sm:text-[11px]">
      <span className="text-blue-400">✦</span>{" "}
      Free shipping for all orders over{" "}
      <span className="font-bold text-blue-300">
        {formatPkr(FREE_SHIPPING_PKR)}
      </span>
      .
      <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
    </div>
  );
}
