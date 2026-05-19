import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import API from "../services/api";

export default function UpdateProduct() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: null,
    description: "",
  });

  const [preview, setPreview] = useState("");


  // GET SINGLE PRODUCT
  const getSingleProduct = async () => {

    try {

      const res = await API.get(
        `admin/${id}`
      );

      setFormData({
        name: res.data.name,
        price: res.data.price,
        image: null,
        description: res.data.description,
      });

      setPreview(
        `http://localhost:5000${res.data.image}`
      );

    } catch (error) {

      console.log(error);

    }
  };


  // HANDLE IMAGE
  const handleImage = (e) => {

    const file = e.target.files[0];

    setFormData({
      ...formData,
      image: file,
    });

    setPreview(
      URL.createObjectURL(file)
    );
  };


  // UPDATE PRODUCT
  const handleUpdate = async (e) => {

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

      // IMAGE
      if (formData.image) {

        productData.append(
          "image",
          formData.image
        );
      }


      await API.put(
        `admin/update/${id}`,
        productData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert("Product Updated Successfully");

      navigate("/admin/products");

    } catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    getSingleProduct();

  }, []);


  return (

    <div className="max-w-2xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-8">
        Update Product
      </h1>


      <form
        onSubmit={handleUpdate}
        className="space-y-5 bg-white p-8 rounded-3xl shadow"
      >

        {/* PRODUCT NAME */}
        <input
          type="text"
          placeholder="Product Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
          className="w-full border p-4 rounded-xl"
        />


        {/* PRICE */}
        <input
          type="text"
          placeholder="Price"
          value={formData.price}
          onChange={(e) =>
            setFormData({
              ...formData,
              price: e.target.value,
            })
          }
          className="w-full border p-4 rounded-xl"
        />


        {/* IMAGE */}
        <div className="border p-4 rounded-xl">

          <label className="block mb-3 font-semibold">
            Update Product Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="w-full"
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
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value,
            })
          }
          className="w-full border p-4 rounded-xl h-32"
        />


        {/* BUTTON */}
        <button className="bg-black text-white px-6 py-3 rounded-2xl">
          Update Product
        </button>

      </form>

    </div>
  );
}