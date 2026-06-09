import { Product, Admin } from "../models/Schema.js";
import fs from 'fs';
import path from 'path';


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
        let {
            title,
            description,
            sizes,
            price,
            discount,
            category,
            gender,
        } = req.body;

        // Convert sizes string to array
        const parsedSizes = sizes
            ? sizes
                  .split(",")
                  .map((size) => size.trim())
                  .filter((size) => size !== "")
            : [];

        // Main image
        const mainImg = req.files?.mainImg?.[0]
            ? `http://localhost:6001/uploads/${req.files.mainImg[0].filename}`
            : "";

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
            carousel,
            sizes: parsedSizes,
            category,
            gender,
            price: Number(price),
            discount: Number(discount),
        });

        const savedProduct = await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            product: savedProduct,
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        let {
            title,
            description,
            sizes,
            price,
            discount,
            category,
            gender
        } = req.body;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Convert sizes string to array
        const parsedSizes = sizes
            ? sizes
                  .split(",")
                  .map((size) => size.trim())
                  .filter((size) => size !== "")
            : product.sizes;

        // Update main image if uploaded
        let mainImg = product.mainImg;

        if (req.files?.mainImg?.[0]) {
            mainImg = `http://localhost:6001/uploads/${req.files.mainImg[0].filename}`;
        }

        // Update carousel if uploaded
        let carousel = product.carousel;

        if (req.files?.carousel?.length > 0) {
            carousel = req.files.carousel.map(
                (file) =>
                    `http://localhost:6001/uploads/${file.filename}`
            );
        }

        product.title = title || product.title;
        product.description = description || product.description;
        product.sizes = parsedSizes;
        product.price = price ? Number(price) : product.price;
        product.discount = discount ? Number(discount) : product.discount;
        product.category = category || product.category;
        product.gender = gender || product.gender;
        product.mainImg = mainImg;
        product.carousel = carousel;

        const updatedProduct = await product.save();

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        // Delete main image
        if (product.mainImg) {
            const mainImgPath = path.join(
                process.cwd(),
                'uploads',
                path.basename(product.mainImg)
            );

            if (fs.existsSync(mainImgPath)) {
                fs.unlinkSync(mainImgPath);
            }
        }

        // Delete carousel images
        if (product.carousel?.length) {
            product.carousel.forEach((img) => {
                const imgPath = path.join(
                    process.cwd(),
                    'uploads',
                    path.basename(img)
                );

                if (fs.existsSync(imgPath)) {
                    fs.unlinkSync(imgPath);
                }
            });
        }

        await Product.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};