type P = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const wrap =
  (size: number, children: React.ReactNode, extra: object = {}) =>
  // eslint-disable-next-line react/display-name
  ({ className }: P) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" {...base} {...extra}>
      {children}
    </svg>
  );

export const CartIcon = wrap(
  22,
  <>
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
  </>,
);

export const UserIcon = wrap(
  22,
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </>,
);

export const ListIcon = wrap(
  16,
  <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  { strokeWidth: 2.4 },
);

export const SearchIcon = wrap(
  18,
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </>,
  { strokeWidth: 2.4 },
);

export const MenuIcon = wrap(24, <path d="M3 6h18M3 12h18M3 18h18" />);

export const ArrowRightIcon = wrap(14, <path d="M5 12h14M13 6l6 6-6 6" />, { strokeWidth: 2.2 });

export const ChevronRightIcon = wrap(12, <path d="m9 6 6 6-6 6" />, { strokeWidth: 2.6 });

export const ArrowUpIcon = wrap(14, <path d="M12 19V5M6 11l6-6 6 6" />, { strokeWidth: 2.4 });

export const PlaneIcon = wrap(
  44,
  <path d="M21.500 2.500 10 14M21.500 2.500l-7 19-4.500-7.500L2.500 9.500l19-7Z" />,
  { strokeWidth: 1.6 },
);

export const PinIcon = wrap(
  14,
  <>
    <path d="M12 22s7-6.500 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12Z" />
    <circle cx="12" cy="10" r="2.500" />
  </>,
  { fill: "currentColor", stroke: "none" },
);

export const MailIcon = wrap(
  14,
  <>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </>,
);

export const PhoneIcon = wrap(
  14,
  <path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.300 1.800.6 2.800.7a2 2 0 0 1 1.700 2Z" />,
);

export const StarIcon = ({ className }: P) => (
  <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.700 21.500l1.700-7.300L2 9.500l7.100-.6L12 2Z" />
  </svg>
);
