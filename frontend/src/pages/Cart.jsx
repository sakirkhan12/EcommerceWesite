import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";
import API from "../services/api";

export default function Cart() {

  const navigate = useNavigate();

  const { cart, fetchCart, removeFromCart } =
    useContext(CartContext);

  const [loading, setLoading] = useState(true);

  // LOAD CART
  useEffect(() => {

    const loadCart = async () => {

      await fetchCart();

      setLoading(false);

    };

    loadCart();

  }, []);


  // INCREASE QUANTITY
  const increaseQuantity = async (id) => {

    try {

      await API.put(
        `/cart/increase/${id}`,
        {},
        {
          withCredentials: true,
        }
      );

      fetchCart();

    } catch (error) {

      console.log(error);

    }
  };


  // DECREASE QUANTITY
  const decreaseQuantity = async (id) => {

    try {

      await API.put(
        `/cart/decrease/${id}`,
        {},
        {
          withCredentials: true,
        }
      );

      fetchCart();

    } catch (error) {

      console.log(error);

    }
  };


  // TOTAL PRICE
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );


  // LOADING
  if (loading) {

    return (
      <h2 className="text-center text-2xl mt-10">
        Loading Cart...
      </h2>
    );
  }


  return (

    <div className="max-w-6xl mx-auto p-6">

      {/* TITLE */}
      <h1 className="text-4xl font-bold mb-10 text-center">
        My Cart
      </h1>


      {/* EMPTY CART */}
      {cart.length === 0 ? (

        <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

          <h2 className="text-3xl font-bold text-gray-700 mb-3">
            Cart is Empty
          </h2>

          <p className="text-gray-500">
            Add products to your cart
          </p>

        </div>

      ) : (

        <div className="space-y-6">

          {/* CART ITEMS */}
          {cart.map((item) => (

            <div
              key={item._id}
              className="bg-white shadow-xl rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
            >

              {/* LEFT */}
              <div className="flex items-center gap-5">

                {/* IMAGE */}
                <img
                  src={`http://localhost:5000${item.product.image}`}
                  alt={item.product.name}
                  className="h-32 w-32 object-cover rounded-2xl border"
                />

                {/* DETAILS */}
                <div>

                  <h2 className="text-2xl font-bold mb-2">
                    {item.product.name}
                  </h2>

                  <p className="text-gray-500 mb-2">
                    Premium Product
                  </p>

                  <h3 className="text-2xl font-bold text-purple-600">
                    ₹ {item.product.price}
                  </h3>

                </div>

              </div>


              {/* RIGHT */}
              <div className="flex items-center gap-5">

                {/* QUANTITY */}
                <div className="flex items-center bg-white border border-gray-300 rounded-2xl shadow-md overflow-hidden">

                  {/* DECREASE */}
                  <button
                    onClick={() => decreaseQuantity(item._id)}
                    className="w-12 h-12 flex items-center justify-center text-2xl font-bold text-gray-700 hover:bg-red-500 hover:text-white transition-all duration-200"
                  >
                    −
                  </button>

                  {/* QUANTITY NUMBER */}
                  <div className="w-14 h-12 flex items-center justify-center text-lg font-bold bg-gray-50 border-x border-gray-300">
                    {item.quantity}
                  </div>

                  {/* INCREASE */}
                  <button
                    onClick={() => increaseQuantity(item._id)}
                    className="w-12 h-12 flex items-center justify-center text-2xl font-bold text-gray-700 hover:bg-green-500 hover:text-white transition-all duration-200"
                  >
                    +
                  </button>

                </div>


                {/* REMOVE BUTTON */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-md transition"
                >
                  Remove
                </button>

              </div>

            </div>

          ))}


          {/* TOTAL */}
          <div className="bg-white shadow-xl rounded-3xl p-6 flex items-center justify-between">

            <h2 className="text-3xl font-bold">
              Total
            </h2>

            <h2 className="text-3xl font-bold text-green-600">
              ₹ {totalPrice}
            </h2>

          </div>


          {/* CHECKOUT BUTTON */}
          <div className="flex justify-end">

            <button
              onClick={() => navigate("/checkout")}
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-10 py-4 rounded-2xl text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      )}

    </div>
  );
}