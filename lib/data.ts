// ---- Currency -------------------------------------------------------------
// The original design is in USD. Change this rate to re-price the whole site.
export const USD_TO_PKR = 280;

/** USD -> PKR, rounded to the nearest 100 */
export const toPkr = (usd: number) => Math.round((usd * USD_TO_PKR) / 100) * 100;

/** 224000 -> "PKR 224,000" */
export const formatPkr = (pkr: number) => `PKR ${pkr.toLocaleString("en-US")}`;

export const FREE_SHIPPING_PKR = toPkr(150);

// ---- Content --------------------------------------------------------------
export const navLinks = ["Home", "Products", "Deals", "Reviews", "Blogs"];

export type Category = {
  label: string;
  title: string;
  image: string;
  href: string;
  /** grid placement on lg screens (12-col grid) */
  span: string;
};

export const categories: Category[] = [
  { label: "Enjoy With Earphone", title: "Earphone", image: "/images/categories/earphone.jpg", href: "#products", span: "lg:col-span-3" },
  { label: "New Smart Watch", title: "Watch", image: "/images/categories/watch.jpg", href: "#products", span: "lg:col-span-3" },
  { label: "Trend Devices Laptop", title: "Laptop", image: "/images/categories/laptop.jpg", href: "#products", span: "lg:col-span-6" },
  { label: "Enjoy Gaming Console", title: "Console", image: "/images/categories/console.jpg", href: "#products", span: "lg:col-span-6" },
  { label: "New Game Oculus", title: "Oculus", image: "/images/categories/oculus.jpg", href: "#products", span: "lg:col-span-3" },
  { label: "Trend Amazon Speaker", title: "Speaker", image: "/images/categories/speaker.jpg", href: "#products", span: "lg:col-span-3" },
];

export type Product = {
  id: string;
  name: string;
  type: string;
  priceUsd: number;
  text: string;
  image: string;
};

export const products: Product[] = [
  { id: "phone", name: "Phone Pro", type: "Phone Pro", priceUsd: 800, image: "/images/products/phone.jpg", text: "The iPhone 13 Pro features a powerful chip, pro cameras, 5G, and a stunning display in a sleek design." },
  { id: "console", name: "Gaming Console", type: "Gaming Console", priceUsd: 450, image: "/images/products/console.jpg", text: "The PS5 delivers 4K graphics, ultra-fast loading, DualSense controls, and redefining next-gen gaming." },
  { id: "speaker", name: "Speaker Amplifier", type: "Speaker", priceUsd: 60, image: "/images/products/speaker.jpg", text: "A speaker amplifier boosts sound amplitude, providing clearer, louder audio for better performance." },
  { id: "oculus", name: "Oculus Headsets", type: "Oculus", priceUsd: 400, image: "/images/products/oculus.jpg", text: "Oculus headsets offer immersive visuals, wireless play, hand tracking, and room-scale movement." },
  { id: "laptop", name: "Portable Laptop", type: "Laptop", priceUsd: 180, image: "/images/products/laptop.jpg", text: "A portable laptop offers convenience, power, and long battery life for easy on-the-go use." },
  { id: "watch", name: "Air Glide X", type: "Watch", priceUsd: 90, image: "/images/products/watch.jpg", text: "Special Nike SE™ products are limited edition releases with exclusive designs and materials." },
  { id: "earbuds", name: "Wireless Earbuds", type: "Beats", priceUsd: 40, image: "/images/products/earbuds.jpg", text: "Wireless Earbuds deliver clear sound and deep bass, featuring a comfortable fit." },
  { id: "headphone", name: "Wirless Headphone", type: "Headphones", priceUsd: 120, image: "/images/products/headphone.jpg", text: "Our wireless headphones deliver premium sound, long battery life, and hassle-free listening." },
];

export const deals = [
  {
    id: "black",
    image: "/images/deals/black.jpg",
    swatches: [0, 1, 2, 3].map((i) => `/images/deals/sw-black-${i}.jpg`),
  },
  {
    id: "pink",
    image: "/images/deals/pink.jpg",
    swatches: [0, 1, 2, 3].map((i) => `/images/deals/sw-pink-${i}.jpg`),
  },
].map((d) => ({
  ...d,
  brand: "Airpods Max",
  name: "Airpods Max",
  priceUsd: 129.99,
  oldPriceUsd: 159.99,
}));

export const testimonials = [
  { name: "Emily J.", avatar: "/images/testimonials/emily.jpg", text: "I recently bought my new smartphone from this site, and I couldn't be happier. Fast delivery, great prices, and excellent customer support." },
  { name: "David K.", avatar: "/images/testimonials/david.jpg", text: "Purchased a MacBook here, and the whole process was seamless. The product arrived quickly and in perfect condition. Will shop again for sure!" },
  { name: "Jessica L.", avatar: "/images/testimonials/jessica.jpg", text: "These wireless headphones are a game-changer! Fantastic sound quality and super comfortable. Thank you for the easy buying experience!" },
];

export const blogs = [
  { day: "14", month: "Nov 2024", title: "Reasons to Upgrade Your Smartphone", text: "improved security. Upgrade for smoother, more efficient use.", image: "/images/blog/b1.jpg" },
  { day: "27", month: "Oct 2024", title: "Laptop vs. MacBook: A Quick Guide", text: "seamless integration. Pick based on budget and tech needs.", image: "/images/blog/b2.jpg" },
  { day: "15", month: "Oct 2024", title: "The Case for Wireless Headphones", text: "great sound quality. Wireless is the future of listening.", image: "/images/blog/b3.jpg" },
];

export const footerSections = ["Home", "Products", "Deals", "Reviews", "Blogs"];
export const footerPages = ["Home", "License", "Changelog", "Style Guide", "Blog Detail"];
export const gallery = [0, 1, 2, 3, 4, 5].map((i) => `/images/gallery/g${i + 1}.jpg`);
