import { Admin } from "../models/Schema.js";

export const fetchBanner = async (req, res) => {
    try {
        const admin = await Admin.findOne();
        req.json(admin ? admin.banner : null);
    } catch (err) {
        req.status(500).json({ message: err.message });
    }
};

export const updateBanner = async (req, res) => {
    const { banner } = req.body;
    try {
        const data = await admin.find();
        if (data.length === 0) {
            const NewData = new Admin({ banner, categories: [] });
            await NewData.save();
            return res.json({ message: "Banner updated" });
        } else {
            const admin = await Admin.findOne();
            admin.banner = banner;
            await admin.save();
            return req.json({ message: "Banner updated" });
        }
    } catch (err) {
        req.status(500).json({ message: 'error occured' });
    }
};