const Cart = require("../models/Cart");

/* ================= ADD TO CART ================= */

const addToCart = async (req, res) => {

  try {

    const userId = req.user.id;

    const { productId } = req.body;

    // CHECK EXIST
    const existing = await Cart.findOne({
      user: userId,
      product: productId
    });

    // IF ALREADY EXISTS
    if (existing) {

      existing.quantity += 1;

      await existing.save();

      return res.json({
        message: "Quantity Increased"
      });

    }

    // CREATE NEW
    const cartItem = await Cart.create({
      user: userId,
      product: productId,
      quantity: 1
    });

    res.json(cartItem);

  } catch (error) {

    res.status(500).json(error);

  }

};


/* ================= GET CART ================= */

const getCart = async (req, res) => {

  try {

    const cart = await Cart.find({
      user: req.user.id
    }).populate("product");

    res.json(cart);

  } catch (error) {

    res.status(500).json(error);

  }

};


/* ================= INCREASE QTY ================= */

const increaseQuantity = async (req, res) => {

  try {

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    cartItem.quantity += 1;

    await cartItem.save();

    res.json({
      message: "Quantity Increased"
    });

  } catch (error) {

    res.status(500).json(error);

  }

};


/* ================= DECREASE QTY ================= */

const decreaseQuantity = async (req, res) => {

  try {

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    // REMOVE IF 1
    if (cartItem.quantity === 1) {

      await Cart.findByIdAndDelete(req.params.id);

      return res.json({
        message: "Item Removed"
      });

    }

    cartItem.quantity -= 1;

    await cartItem.save();

    res.json({
      message: "Quantity Decreased"
    });

  } catch (error) {

    res.status(500).json(error);

  }

};


/* ================= REMOVE ITEM ================= */

const removeFromCart = async (req, res) => {

  try {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Removed"
    });

  } catch (error) {

    res.status(500).json(error);

  }

};


module.exports = {
  addToCart,
  getCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
};