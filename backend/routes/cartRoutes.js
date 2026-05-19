const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
  addToCart,
  getCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} = require("../controllers/cartController");

router.post("/add", authMiddleware, addToCart);

router.get("/", authMiddleware, getCart);

//  IMPORTANT
router.put("/increase/:id", authMiddleware, increaseQuantity);

router.put("/decrease/:id", authMiddleware, decreaseQuantity);

router.delete("/:id", authMiddleware, removeFromCart);

module.exports = router;