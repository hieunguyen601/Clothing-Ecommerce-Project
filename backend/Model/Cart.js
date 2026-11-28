import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
    unique: true,
  },
  quantity: {
    type: Number,
    min: 1,
    default: 1,
    validate: Number.isInteger,
  },
});

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
