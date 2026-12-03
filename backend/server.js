import express from "express";
import bcrypt from "bcrypt";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./Model/User.js";
import authMiddleware from "./authMiddleware.js";
import jwt from "jsonwebtoken";
import Product from "./Model/Products.js";
import Cart from "./Model/Cart.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use(cors());

app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Required filling information",
      });
    }

    const saltRounds = 12;
    const hashed_Password = await bcrypt.hash(password, saltRounds);

    const user = await User.create({
      name,
      email,
      password: hashed_Password,
    });

    res.status(201).json({
      message: "Signed up account successfully!",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

app.post("/api/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "Invalid email or password.",
      });
    }

    const compare = await bcrypt.compare(password, user.password);

    if (!compare) {
      return res.status(404).json({
        message: "Invalid email or password.",
      });
    }
    const token = jwt.sign(
      {
        userId: user._id,
        email: email,
      },
      process.env.SECRET_KEY,
      { expiresIn: "6h" },
    );

    res.status(200).json({
      message: "Signed in successfully!",
      data: token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const { category } = req.query;
    const allowedCategories = ["men", "women", "kids", "accessories"];

    if (
      category !== undefined &&
      (typeof category !== "string" || !allowedCategories.includes(category))
    ) {
      return res.status(400).json({ message: "Invalid category" });
    }
    const filter = category ? { category } : {};
    const result = await Product.find(filter);
    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load products." });
  }
});

app.get("/api/carts", async (req, res) => {
  try {
    const cartProducts = await Cart.find().select("quantity");
    const cartCount = cartProducts.reduce(
      (total, item) => total + item.quantity,
      0,
    );
    res.status(200).json({ cartCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load cart count." });
  }
});

app.get("/api/fullCart", async (req, res) => {
  try {
    const fullCart = await Cart.find().populate(
      "productId",
      "title price images brand",
    );
    res.status(200).json(fullCart);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

app.patch("/api/fullCart/:id/decrease", async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Cart.findById(id);
    if (!item) {
      return res.status(404).json({
        message: "Item not found.",
      });
    }

    if (item.quantity > 1) {
      item.quantity -= 1;
      await item.save();
    } else {
      await Cart.findByIdAndDelete(id);
    }

    res.status(200).json({
      message: "Delete item successfully.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

app.patch("/api/fullCart/:id/increase", async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Cart.findById(id);
    const product = await Product.findById(item.productId);

    if (!item) {
      return res.status(404).json({
        message: "Item not found.",
      });
    }

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    if (item.quantity + 1 > (product.stock ?? 0)) {
      return res.status(400).json({
        message: "Quantity cannot exceed available stock",
      });
    }
    item.quantity += 1;
    await item.save();
    res.status(200).json({
      message: "Add item successfully.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

app.patch("/api/fullCart/:id/remove", async (req, res) => {
  try {
    const { id } = req.params;

    await Cart.findByIdAndDelete(id);
    res.status(200).json({
      message: "Remove item successfully.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

app.post("/api/carts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, sizes, color } = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product ID not found",
      });
    }

    let cartProduct = await Cart.findOne({
      productId: id,
    });
    if (cartProduct) {
      cartProduct.quantity += quantity;
      await cartProduct.save();
    } else {
      cartProduct = await Cart.create({
        productId: id,
        quantity,
        sizes,
        color,
      });
    }

    const cartProducts = await Cart.find().select("quantity");
    const cartCount = cartProducts.reduce(
      (total, item) => total + item.quantity,
      0,
    );

    res.status(201).json({
      item: cartProduct,
      cartCount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB server.");
    app.listen(PORT, () => {
      console.log("Server running on port", PORT);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

startServer();
