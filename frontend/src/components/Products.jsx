import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import API from "../services/api";

export default function Products() {

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET PRODUCTS
  const fetchProducts = async () => {
    try {
      const res = await API.get("admin/");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // GET CART
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart", {
        withCredentials: true,
      });

      setCart(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    const loadData = async () => {
      setLoading(true);

      await Promise.all([
        fetchProducts(),
        fetchCart()
      ]);

      setLoading(false);
    };

    loadData();

  }, []);

  // 🔥 refresh function (important for ProductCard)
  const refreshCart = async () => {
    await fetchCart();
  };

  if (loading) {
    return (
      <h2 className="text-center text-2xl mt-10">
        Loading Products...
      </h2>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-14">

      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">
          Trending Products
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            cart={cart}
            refreshCart={refreshCart}
          />
        ))}

      </div>

    </section>
  );
}