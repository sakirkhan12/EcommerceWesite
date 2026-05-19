import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

import { ShoppingCart } from "lucide-react";

export default function Navbar() {

  const navigate = useNavigate();

  const { isAuth, setIsAuth, user, setUser } =
    useContext(AuthContext);

  const { cart } = useContext(CartContext);

  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/users/logout", {
      method: "POST",
      credentials: "include",
    });

    setIsAuth(false);
    setUser(null);
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="bg-white/70 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/home")}
          className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent cursor-pointer"
        >
          MyEcommerce
        </h1>

        <div className="flex items-center gap-6">

          {/* NOT LOGGED IN */}
          {!isAuth ? (
            <>
              <Link
                to="/login"
                className="px-5 py-2 rounded-xl border border-purple-500 text-purple-600 font-medium hover:bg-purple-50 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium shadow-md hover:opacity-90 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {/* USER ROLE */}
              {user?.role === "user" && (
                <>
                  <Link className="text-gray-700 hover:text-purple-600 font-medium transition" to="/home">
                    Home
                  </Link>

                  <Link className="text-gray-700 hover:text-purple-600 font-medium transition" to="/user/products">
                    Products
                  </Link>

                  {/* CART */}
                  <Link
                    to="/cart"
                    className="relative flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium transition"
                  >
                    <ShoppingCart size={20} />
                    Cart

                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow">
                      {cart?.length || 0}
                    </span>
                  </Link>


                  <Link
                    className="text-gray-700 hover:text-purple-600 font-medium transition"
                    to="/my-orders"
                  >
                    My Orders
                  </Link>
                </>
              )}

              {/* ADMIN ROLE */}
              {user?.role === "admin" && (
                <>
                  <Link className="text-gray-700 hover:text-purple-600 font-medium transition" to="/admin/dashboard">
                    Dashboard
                  </Link>

                  <Link className="text-gray-700 hover:text-purple-600 font-medium transition" to="/admin/products">
                    Products
                  </Link>

                  <Link className="text-gray-700 hover:text-purple-600 font-medium transition" to="/admin/addproducts">
                    Add Product
                  </Link>
                </>
              )}

              {/* USER NAME */}
              <div className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                👤 {user?.name}
              </div>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition shadow-sm"
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}