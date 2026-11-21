import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import Products from "@/components/Products";
import SaleBanner from "@/components/SaleBanner";
import Deals from "@/components/Deals";
import Testimonials from "@/components/Testimonials";
import Blogs from "@/components/Blogs";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* <TopBar /> */}
      <Header />
      <main>
        <Hero />
        <CategoryGrid />
        <Products />
        <SaleBanner />
        <Deals />
        <Testimonials />
        <Blogs />
      </main>
      <Newsletter />
      <Footer />
    </>
  );
}
