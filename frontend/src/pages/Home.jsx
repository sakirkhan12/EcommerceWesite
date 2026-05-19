import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Products from "../components/Products";
import SaleBanner from "../components/SaleBanner";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      <Hero />

      <Categories />

      <Products />

      <SaleBanner />

      <Footer />

    </div>
  );
}