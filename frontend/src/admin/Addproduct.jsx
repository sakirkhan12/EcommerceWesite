import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

export default function AddProduct() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");


  // HANDLE CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  // HANDLE IMAGE
  const handleImage = (e) => {

    const file = e.target.files[0];

    setImage(file);

    setPreview(URL.createObjectURL(file));

  };


  // ADD PRODUCT
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const productData = new FormData();

      productData.append(
        "name",
        formData.name
      );

      productData.append(
        "price",
        formData.price
      );

      productData.append(
        "description",
        formData.description
      );

      productData.append(
        "image",
        image
      );


      await API.post(
        "admin/upload",
        productData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );


      alert("Product Added Successfully");

      navigate("/admin/products");

    } catch (error) {

      console.log(error);

    }
  };


  return (

    <div className="max-w-2xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-8">
        Add Product
      </h1>


      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white p-8 rounded-3xl shadow"
      >

        {/* PRODUCT NAME */}
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl outline-none"
          required
        />


        {/* PRICE */}
        <input
          type="text"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl outline-none"
          required
        />


        {/* IMAGE */}
        <div className="border p-4 rounded-xl">

          <label className="block text-gray-700 font-semibold mb-3">
            Upload Product Images
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="w-full"
            required
          />


          {/* IMAGE PREVIEW */}
          {
            preview && (
              <img
                src={preview}
                alt="preview"
                className="h-40 w-40 object-cover rounded-2xl mt-5"
              />
            )
          }

        </div>


        {/* DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl h-32 outline-none"
        />


        {/* BUTTON */}
        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition"
        >
          Add Products
        </button>

      </form>

    </div>
  );
}