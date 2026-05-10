import { Product, Admin } from "../models/Schema.js";

export const fetchProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'error occured' });
    }
};

export const fetchProductDetails = async (req, res) => {

    const { id } = req.params;

    try {

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        res.json(product);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'error occured'
        });
    }
};

export const fetchCategories = async (req, res) => {
    try {
        let admin = await Admin.findOne();
        if (!admin) {
            admin = new Admin({ banner: '', categories: [] });
            await admin.save();
        }
        res.json(admin.categories);
    } catch (err) {
        console.error('fetchCategories error:', err);
        res.status(500).json({ message: 'error occured' });
    }
};

export const addNewProduct = async (req, res) => {

    try {

        const {
            title,
            description,
            sizes,
            price,
            discount,
            category,
            gender,
        } = req.body;

        // Main image
        const mainImg = req.files?.mainImg?.[0]
            ? `http://localhost:6001/uploads/${req.files.mainImg[0].filename}`
            : '';

        // Carousel images
        const carousel = req.files?.carousel
            ? req.files.carousel.map(
                (file) =>
            `http://localhost:6001/uploads/${file.filename}`
            )
            : [];

        const newProduct = new Product({
            title,
            description,
            mainImg,
            sizes,
            price,
            discount,
            category,
            gender,
            carousel
        });

        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: 'Product added successfully',
            product: savedProduct
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
};