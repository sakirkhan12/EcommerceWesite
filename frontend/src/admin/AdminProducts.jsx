import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import API from "../services/api";

export default function Products() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);


  // GET PRODUCTS
  const fetchProducts = async () => {

    try {

      const res = await API.get("admin/");

      setProducts(res.data);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);

    }
  };


  // DELETE PRODUCT
  const deleteProduct = async (id) => {

    try {

      await API.delete(`admin/delete/${id}`);

      fetchProducts();

    } catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    fetchProducts();

  }, []);


  if (loading) {

    return (
      <h1 className="text-center text-3xl mt-20">
        Loading...
      </h1>
    );
  }


  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          All Productss
        </h1>


        <Link
          to="/admin/addproducts"
          className="bg-black text-white px-6 py-3 rounded-2xl"
        >
          Add Product
        </Link>

      </div>


      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

        {products.map((product) => (

          <div
            key={product._id}
            className="bg-white rounded-3xl shadow overflow-hidden"
          >

            <img
              src={`http://localhost:5000${product.image}`}
              alt={product.name}
              className="h-64 w-full object-cover"
            />


            <div className="p-5">

              <h2 className="text-2xl font-semibold mb-2">
                {product.name}
              </h2>

              <p className="text-gray-500 mb-4">
                {product.description}
              </p>

              <h3 className="text-2xl font-bold mb-5">
                ₹ {product.price}
              </h3>


              <div className="flex gap-3">

                <Link
                  to={`/admin/update-product/${product._id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                >
                  Update
                </Link>


                <button
                  onClick={() => deleteProduct(product._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-xl"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}