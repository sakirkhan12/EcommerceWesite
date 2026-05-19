import { useEffect, useState } from "react";
import API from "../services/api";

export default function MyOrders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH ORDERS
  const fetchOrders = async () => {

    try {

      const res = await API.get(
        "/orders/my-orders",
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      setOrders(res.data || []);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);


  // LOADING
  if (loading) {

    return (
      <h2 className="text-center text-2xl mt-10">
        Loading Orders...
      </h2>
    );
  }


  return (

    <div className="max-w-6xl mx-auto p-6">

      {/* TITLE */}
      <h1 className="text-4xl font-bold mb-10 text-center">
        My Orders
      </h1>


      {/* EMPTY */}
      {orders.length === 0 ? (

        <div className="bg-white shadow-lg rounded-3xl p-10 text-center">

          <h2 className="text-3xl font-bold text-gray-700 mb-3">
            No Orders Found
          </h2>

          <p className="text-gray-500">
            You have not placed any order yet
          </p>

        </div>

      ) : (

        <div className="space-y-8">

          {orders.map((order) => (

            <div
              key={order._id}
              className="bg-white shadow-xl rounded-3xl p-6"
            >

              {/* ORDER HEADER */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-3">

                <div>

                  <h2 className="text-2xl font-bold">
                    Order ID
                  </h2>

                  <p className="text-gray-500 text-sm break-all">
                    {order._id}
                  </p>

                </div>

                <div className="flex items-center gap-4">

                  <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                    Placed
                  </span>

                  <h2 className="text-2xl font-bold text-purple-600">
                    ₹ {order.totalAmount}
                  </h2>

                </div>

              </div>


              {/* PRODUCTS */}
              <div className="space-y-5">

                {order.products?.length > 0 ? (

                  order.products.map((item, index) => (

                    <div
                      key={index}
                      className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 border rounded-2xl p-4"
                    >

                      {/* LEFT */}
                      <div className="flex items-center gap-5">

                        <img
                          src={`http://localhost:5000${item.product?.image}`}
                          alt={item.product?.name}
                          className="h-24 w-24 object-cover rounded-2xl border"
                        />

                        <div>

                          <h2 className="text-xl font-bold">
                            {item.product?.name}
                          </h2>

                          <p className="text-gray-500">
                            Quantity: {item.quantity}
                          </p>

                          <h3 className="text-lg font-semibold text-purple-600">
                            ₹ {item.product?.price}
                          </h3>

                        </div>

                      </div>


                      {/* RIGHT */}
                      <div className="text-right">

                        <p className="text-gray-500 mb-1">
                          Subtotal
                        </p>

                        <h2 className="text-2xl font-bold text-green-600">
                          ₹ {(item.product?.price || 0) * item.quantity}
                        </h2>

                      </div>

                    </div>

                  ))

                ) : (

                  <p className="text-gray-500">
                    No products found in this order
                  </p>

                )}

              </div>


              {/* SHIPPING DETAILS */}
              <div className="mt-8 bg-gray-50 rounded-2xl p-5">

                <h2 className="text-2xl font-bold mb-4">
                  Shipping Details
                </h2>

                <div className="space-y-2 text-gray-700">

                  <p>
                    <span className="font-semibold">
                      Name:
                    </span>{" "}
                    {order.fullName}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Phone:
                    </span>{" "}
                    {order.phone}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Address:
                    </span>{" "}
                    {order.address}
                  </p>

                  <p>
                    <span className="font-semibold">
                      City:
                    </span>{" "}
                    {order.city}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Pincode:
                    </span>{" "}
                    {order.pincode}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}