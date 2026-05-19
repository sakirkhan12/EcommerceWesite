const express = require("express");

const router = express.Router();

const upload = require("../middlewares/uploadMiddleware");

const {
  getProducts,
  getSingleProduct,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");


// GET ALL PRODUCTS
router.get(
  "/",
  getProducts
);


// GET SINGLE PRODUCT
router.get(
  "/:id",
  getSingleProduct
);


// ADD PRODUCT
router.post(
  "/upload",
  upload.single("image"),
  addProduct
);


// UPDATE PRODUCT
router.put(
  "/update/:id",
  upload.single("image"),
  updateProduct
);


// DELETE PRODUCT
router.delete(
  "/delete/:id",
  deleteProduct
);


module.exports = router;