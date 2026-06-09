import { Cart, Product } from "../models/Schema.js";

export const fetchCartItems = async (req, res) => {
    try {
        const userId = req.user.id;

        const items = await Cart.find({ userId });

        res.status(200).json(items);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

export const addToCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            productId,
            size,
            quantity = 1
        } = req.body;

        if (!productId) {
            return res.status(400).json({
                message: "Product ID is required"
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (
            size &&
            product.sizes &&
            product.sizes.length > 0 &&
            !product.sizes.includes(size)
        ) {
            return res.status(400).json({
                message: "Invalid size selected"
            });
        }

        if (quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1"
            });
        }

        const existingItem = await Cart.findOne({
            userId,
            title: product.title,
            size
        });

        if (existingItem) {
            existingItem.quantity += quantity;

            await existingItem.save();

            return res.status(200).json({
                message: "Cart updated",
                cartItem: existingItem
            });
        }

        const cartItem = new Cart({
            userId,
            title: product.title,
            description: product.description,
            mainImg: product.mainImg,
            size,
            quantity,
            price: product.price,
            discount: product.discount
        });

        await cartItem.save();

        res.status(201).json({
            message: "Item added to cart",
            cartItem
        });

        } catch (err) {
            console.error(err);

            res.status(500).json({
                message: err.message
            });
        }
};

export const increaseCartQuantity = async (req, res) => {
    try {
        const { id } = req.body;

        const item = await Cart.findOne({
            _id: id,
            userId: req.user.id
        });

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        item.quantity += 1;

        await item.save();

        res.status(200).json({
            message: "Quantity increased"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

export const decreaseCartQuantity = async (req, res) => {
    try {
        const { id } = req.body;

        const item = await Cart.findOne({
            _id: id,
            userId: req.user.id
        });

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (item.quantity === 1) {
            await Cart.deleteOne({
                _id: id,
                userId: req.user.id
            });

            return res.status(200).json({
                message: "Item removed from cart"
            });
        }

        item.quantity -= 1;

        await item.save();

        res.status(200).json({
            message: "Quantity decreased"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

export const removeItemFromCart = async (req, res) => {
    try {
        const { id } = req.body;

        const deleted = await Cart.findOneAndDelete({
            _id: id,
            userId: req.user.id
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item removed from cart"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};