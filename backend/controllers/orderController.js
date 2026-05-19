const Order = require("../models/Order");
const Cart = require("../models/Cart");
const User = require("../models/userModel");

const { sendCongratulationsMail } = require("../utils/sendEmail");


// PLACE ORDER
const placeOrder = async (req, res) => {

  try {

    const userId = req.user.id;

    const {
      fullName,
      phone,
      address,
      city,
      pincode,
    } = req.body;


    // GET USER
    const user = await User.findById(userId);


    // GET USER CART
    const cartItems = await Cart.find({
      user: userId,
    }).populate("product");


    // TOTAL PRICE
    const totalPrice = cartItems.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );


    // CREATE ORDER
    const order = await Order.create({

      user: userId,

      products: cartItems.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      })),

      fullName,
      phone,
      address,
      city,
      pincode,

      totalPrice,
    });


    // CLEAR CART
    await Cart.deleteMany({
      user: userId,
    });


    // SEND EMAIL
    try {

      await sendCongratulationsMail(
        user.email,
        user.name,
        order._id,
        order.totalPrice
      );

    } catch (emailError) {

      console.log(
        "Email error:",
        emailError.message
      );

    }


    res.status(201).json({
      message: "Order placed successfully",
      order,
    });

  } catch (error) {

    res.status(500).json(error);

  }
};


// GET MY ORDERS
const getMyOrders = async (req, res) => {

  try {

    const orders = await Order.find({
      user: req.user.id,
    })
      .populate("products.product")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {

    res.status(500).json(error);

  }
};


module.exports = {
  placeOrder,
  getMyOrders,
};