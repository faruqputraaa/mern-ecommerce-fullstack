import { Order, Cart, Product } from "../models/Schema.js";

export const fetchOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const fetchUserOrders = async (req, res) => {
    try {
        const userId = req.user.id;

        const orders = await Order.find({ userId })
            .sort({ _id: -1 });

        res.json(orders);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

export const buyProduct = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            productId,
            size,
            quantity,
            mobile,
            address,
            pincode,
            paymentMethod,
            orderDate
        } = req.body;

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const order = new Order({
            userId,
            mobile,
            address,
            pincode,

            title: product.title,
            description: product.description,
            mainImg: product.mainImg,
            size,
            quantity,

            price: product.price,
            discount: product.discount,

            paymentMethod,
            orderDate
        });

        await order.save();

        res.status(201).json({
            message: "Order placed successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

export const cancelOrder = async (req, res) => {
    const { id } = req.body;

    try {
        const order = await Order.findOne({
        _id: id,
        userId: req.user.id
    });
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        order.orderStatus = "cancelled";
        await order.save();
        res.json({ message: "Order cancelled" });
    } catch (err) {
        res.status(500).json({ message: 'error occured' });
    }   
};

export const updateOrderStatus = async (req, res) => {
    const { id, updateStatus } = req.body;

    const order = await Order.findById(id);

    if (!order) {
        return res.status(404).json({
            message: "Order not found"
        });
    }

    order.orderStatus = updateStatus;

    await order.save();

    res.json({
        message: "Order status updated"
    });
};

export const placeCartOrder = async (req, res) => {
    const userId = req.user.id;

    const {
        name,
        mobile,
        address,
        pincode,
        paymentMethod,
        orderDate
    } = req.body;

    try {
        const cartItems = await Cart.find({ userId });

        await Promise.all(
            cartItems.map(async (item) => {
                const newOrder = new Order({
                    userId,
                    name,
                    mobile,
                    address,
                    pincode,
                    title: item.title,
                    description: item.description,
                    mainImg: item.mainImg,
                    size: item.size,
                    quantity: item.quantity,
                    price: item.price,
                    discount: item.discount,
                    paymentMethod,
                    orderDate
                });

                await newOrder.save();
                await Cart.deleteOne({ _id: item._id });
            })
        );

        res.status(201).json({
            message: "Order placed successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};
