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
  const [errors, setErrors] = useState({});

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // IMAGE
  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // VALIDATION
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.price) {
      newErrors.price = "Price is required";
    } else if (isNaN(formData.price) || Number(formData.price) <= 0) {
      newErrors.price = "Price must be a valid positive number";
    }

    if (!image) {
      newErrors.image = "Product image is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const productData = new FormData();
      productData.append("name", formData.name);
      productData.append("price", formData.price);
      productData.append("description", formData.description);
      productData.append("image", image);

      await API.post("admin/upload", productData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product Added Successfully");
      navigate("/admin/products");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">Add Product</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white p-8 rounded-3xl shadow"
      >
        {/* NAME */}
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl outline-none"
        />
        {errors.name && <p className="text-red-500">{errors.name}</p>}

        {/* PRICE */}
        <input
          type="text"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl outline-none"
        />
        {errors.price && <p className="text-red-500">{errors.price}</p>}

        {/* IMAGE */}
        <div className="border p-4 rounded-xl">
          <label className="block text-gray-700 font-semibold mb-3">
            Upload Product Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="w-full"
          />

          {errors.image && <p className="text-red-500">{errors.image}</p>}

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="h-40 w-40 object-cover rounded-2xl mt-5"
            />
          )}
        </div>

        {/* DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl h-32 outline-none"
        />
        {errors.description && (
          <p className="text-red-500">{errors.description}</p>
        )}

        {/* BUTTON */}
        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}