import { Cart } from "../models/Schema.js";

export const fetchCartItems = async (req, res) => {
    const { userId } = req.query;
    try {
        const items = await Cart.find({ userId });
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const addToCart = async (req, res) => {
    const { userId, title, description, mainImg, size, quantity, price, discount } = req.body;

    try {
        const item = new Cart({ userId, title, description, mainImg, size, quantity, price, discount });
        await item.save();
        res.status(201).json({ message: "Item added to cart" });
    } catch (err) {
        res.status(500).json({ message: 'error occured' });
    }
};

export const increaseCartQuantity = async (req, res) => {
    const { id } = req.body;

    try {
        const item = await Cart.findById(id);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }
        item.quantity += 1;
        await item.save();
        res.json({ message: "Quantity increased" });
    } catch (err) {
        res.status(500).json({ message: 'error occured' });
    }
};

export const decreaseCartQuantity = async (req, res) => {
    const { id } = req.body;

    try {
        const item = await Cart.findById(id);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }
        if (item.quantity > 1) {
            item.quantity -= 1;
            await item.save();
            res.json({ message: "Quantity decreased" });
        } else {
            await Cart.findByIdAndDelete(id);
            res.json({ message: "Item removed from cart" });
        }
    } catch (err) {
        res.status(500).json({ message: 'error occured' });
    }
};

export const removeItemFromCart = async (req, res) => {
    const { id } = req.body;

    try {
        const item = await Cart.findById(id);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }
        await Cart.findByIdAndDelete(id);
        res.json({ message: "Item removed from cart" });
    } catch (err) {
        res.status(500).json({ message: 'error occured' });
    }
};
