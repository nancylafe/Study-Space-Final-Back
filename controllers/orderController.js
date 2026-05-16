import Order from "../models/order.js";
import jwt from "jsonwebtoken";

export const createOrder = async (req, res) => {

    try {
        const {token} = req.headers;
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const userId = decoded.id;


        const { items } = req.body;

        if (!items || items.length == 0) {
            return res.status(400).json({ message: "Items are required" });
        }
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        req.body.total = total;
        req.body.userId= userId;
        const order = await Order.create(req.body);
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: "Error creating order", error: error.message });
    }
}

export const getAllOrders = async (req, res) => {

    try {
           const {token} = req.headers;
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const userId = decoded.id;

        const orders = await Order.findAll({
            where: { userId }
        });
        res.status(201).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error get order", error: error.message });
    }
}

export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const validStatuses = ["PENDING", "PREPARING", "COMPLETED", "CANCELLED"];
    const { status } = req.body;

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status",
        validStatuses,
      });
    }

    await order.update({ status });

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: "Error updating order status",
      error: error.message,
    });
  }
};