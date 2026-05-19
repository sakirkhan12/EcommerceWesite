const Product = require("../models/productModel");


// GET ALL PRODUCTS
const getProducts = async (req, res) => {

  try {

    const products = await Product.find();

    res.status(200).json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// GET SINGLE PRODUCT
const getSingleProduct = async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);

    if (!product) {

      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// ADD PRODUCT
const addProduct = async (req, res) => {

  try {

    const { name, price, description } = req.body;


    // IMAGE PATH
    const image = req.file
      ? `/uploads/${req.file.filename}`
      : "";


    const newProduct = new Product({
      name,
      price,
      image,
      description,
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product Added Successfully",
      product: newProduct,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// UPDATE PRODUCT
const updateProduct = async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);

    if (!product) {

      return res.status(404).json({
        message: "Product not found",
      });
    }


    // IMAGE UPDATE
    let image = product.image;

    if (req.file) {

      image = `/uploads/${req.file.filename}`;
    }


    const updatedProduct = await Product.findByIdAndUpdate(

      req.params.id,

      {
        name: req.body.name,
        price: req.body.price,
        description: req.body.description,
        image,
      },

      {
        new: true,
      }
    );

    res.status(200).json({
      message: "Product Updated Successfully",
      product: updatedProduct,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// DELETE PRODUCT
const deleteProduct = async (req, res) => {

  try {

    const deletedProduct = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!deletedProduct) {

      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


module.exports = {
  getProducts,
  getSingleProduct,
  addProduct,
  updateProduct,
  deleteProduct,
};