import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import API from "../services/api";

export default function Checkout() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // PLACE ORDER
  const onSubmit = async (data) => {

    try {

      await API.post(
        "/orders/place",
        data,
        {
          withCredentials: true,
        }
      );

      navigate("/order-success");

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="max-w-3xl mx-auto p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-8">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Shipping Details
        </h1>


        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >

          {/* FULL NAME */}
          <div>

            <label className="font-semibold block mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter full name"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-purple-500"
              
              {...register("fullName", {
                required: "Full name is required",
                minLength: {
                  value: 3,
                  message: "Minimum 3 characters required",
                },
              })}
            />

            {errors.fullName && (
              <p className="text-red-500 mt-1">
                {errors.fullName.message}
              </p>
            )}

          </div>


          {/* PHONE */}
          <div>

            <label className="font-semibold block mb-2">
              Phone Number
            </label>

            <input
              type="text"
              placeholder="Enter phone number"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-purple-500"

              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10 digit number",
                },
              })}
            />

            {errors.phone && (
              <p className="text-red-500 mt-1">
                {errors.phone.message}
              </p>
            )}

          </div>


          {/* ADDRESS */}
          <div>

            <label className="font-semibold block mb-2">
              Address
            </label>

            <textarea
              rows="4"
              placeholder="Enter address"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-purple-500"

              {...register("address", {
                required: "Address is required",
                minLength: {
                  value: 10,
                  message: "Address must be at least 10 characters",
                },
              })}
            />

            {errors.address && (
              <p className="text-red-500 mt-1">
                {errors.address.message}
              </p>
            )}

          </div>


          {/* CITY */}
          <div>

            <label className="font-semibold block mb-2">
              City
            </label>

            <input
              type="text"
              placeholder="Enter city"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-purple-500"

              {...register("city", {
                required: "City is required",
              })}
            />

            {errors.city && (
              <p className="text-red-500 mt-1">
                {errors.city.message}
              </p>
            )}

          </div>


          {/* PINCODE */}
          <div>

            <label className="font-semibold block mb-2">
              Pincode
            </label>

            <input
              type="text"
              placeholder="Enter pincode"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-purple-500"

              {...register("pincode", {
                required: "Pincode is required",
                pattern: {
                  value: /^[0-9]{6}$/,
                  message: "Enter valid 6 digit pincode",
                },
              })}
            />

            {errors.pincode && (
              <p className="text-red-500 mt-1">
                {errors.pincode.message}
              </p>
            )}

          </div>


          {/* BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-linear-to-r from-purple-600 to-pink-500 text-white py-4 rounded-2xl text-lg font-semibold shadow-lg hover:opacity-90 transition"
          >
            {isSubmitting
              ? "Placing Order..."
              : "Place Order"}
          </button>

        </form>

      </div>

    </div>
  );
}