import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function ProductCard({ product }) {

  const { cart, addToCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);

  // check already added
  const isAdded = cart?.some(
    (item) => item.product._id === product._id
  );

  const handleAddToCart = async () => {
    setLoading(true);
    await addToCart(product._id);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl shadow overflow-hidden">

      <img
        src={`http://localhost:5000${product.image}`}
        alt={product.name}
        className="h-64 w-full object-cover"
      />

      <div className="p-5">

        <h3 className="text-xl font-bold">
          {product.name}
        </h3>

        <p className="text-gray-500">
          ₹ {product.price}
        </p>

        <button
          onClick={handleAddToCart}
          disabled={isAdded || loading}
          className={`mt-4 px-4 py-2 rounded-xl flex items-center gap-2 text-white transition
            ${isAdded
              ? "bg-green-600 cursor-not-allowed"
              : "bg-black hover:bg-gray-800"
            }
          `}
        >
          <ShoppingCart size={18} />

          {isAdded
            ? "Added"
            : loading
              ? "Adding..."
              : "Add to Cart"
          }
        </button>

      </div>
    </div>
  );
}