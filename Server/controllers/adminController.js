import { Admin } from "../models/Schema.js";

export const fetchBanner = async (req, res) => {
    try {
        const admin = await Admin.findOne();
        res.json(admin ? admin.banner : null);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const updateBanner = async (req, res) => {
    const { banner } = req.body;
    try {
        const data = await Admin.find();
        if (data.length === 0) {
            const NewData = new Admin({ banner, categories: [] });
            await NewData.save();
            return res.json({ message: "Banner updated" });
        } else {
            const adminDoc = await Admin.findOne();
            adminDoc.banner = banner;
            await adminDoc.save();
            return res.json({ message: "Banner updated" });
        }
    } catch (err) {
        res.status(500).json({ message: 'error occured' });
    }
};
