require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require("cookie-parser");
const path = require("path");

const connectDB = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require("./routes/orderRoutes");

const app = express();


// MIDDLEWARE
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());


// STATIC FOLDER FOR IMAGES
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));


// ROUTES
app.use('/api/users', userRoutes);

// ADMIN / PRODUCTS
app.use("/api/admin", productRoutes);

// CART ROUTES NEW
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);


// SERVER START
const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`server running port ${PORT}`);
});