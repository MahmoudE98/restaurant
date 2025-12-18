const Order = require("../models/Order");

const createOrder = async (req, res) => {
  try {
    const { items, subtotal, taxes, total } = req.body;
    console.log("Order data:", items, subtotal, total); // <-- debug

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = new Order({ items, subtotal, taxes, total });
    const savedOrder = await order.save();
    console.log("Order saved:", savedOrder); // <-- debug

    res.status(201).json(savedOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};

module.exports = { createOrder };
