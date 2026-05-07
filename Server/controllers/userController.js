import { User } from '../models/Schema.js';
import bcrypt from 'bcrypt';

export const fetchUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Error occured' });
    }
};