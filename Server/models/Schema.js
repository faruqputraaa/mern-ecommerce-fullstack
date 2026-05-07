import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {type: String, required: true},
    password: {type: String, required: true},
    email: {type: String, required: true},
    usertype: {type: String, required: true},
});

const adminSchema = new mongoose.Schema({
    banner: {type: String, required: true},
    categories: {type: Array, required: true}
});

const productSchema = new mongoose.Schema({
    title : {type: String},
    description : {type: String},
    mainImg: {type: String},
    carouser: {type: Array},
    sizes: {type: Array},
    category: {type: String},
    gender: {type: String},
    price: {type: Number},
    discount: {type: Number},
});

const orderSchema = new mongoose.Schema({
    userId: {type: String},
    name: {type: String},
    email: {type: String},
    mobile: {type: String},
    address: {type: String},
    pincode: {type: String},
    title: {type: String},
    description: {type: String},
    mainImg: {type: String},
    size: {type: String},
    quantity: {type: Number},
    price: {type: Number},
    discount: {type: Number},
    paymentMethod: {type: String},
    orderDate: { type: String },
    deliveryDate: { type: String },
    orderStatus: {type: String, default: "order placed"},
});

const cartSchema = new mongoose.Schema({
    userId: {type: String},
    title: {type: String},
    description: {type: String},
    mainImg: {type: String},
    size: {type: String},
    quantity: {type: Number},
    price: {type: Number},
    discount: {type: Number},
});

export const User = mongoose.model("users", userSchema);
export const Admin = mongoose.model("admins", adminSchema);
export const Product = mongoose.model("products", productSchema);
export const Order = mongoose.model("orders", orderSchema);
export const Cart = mongoose.model("carts", cartSchema);