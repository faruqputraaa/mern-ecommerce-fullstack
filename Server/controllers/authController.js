import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/Schema.js';

const generateToken = (id, usertype) => {
    return jwt.sign(
        { id, usertype },
        process.env.JWT_SECRET,
        {
            expiresIn: '15m'
        }
    );
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (
            !user ||
            !(await bcrypt.compare(password, user.password))
        ) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = generateToken(
            user._id,
            user.usertype
        );

        const { password: _, ...userData } = user._doc;

        res.status(200).json({
            ...userData,
            token
        });

    } catch (err) {
        res.status(500).json({
            message: 'Server error'
        });
    }
};

export const register = async (req, res) => {
    const {
        username,
        email,
        password,
        usertype
    } = req.body;

    try {

        const existingUser = await User.findOne({
            email
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            usertype
        });

        const userCreated = await newUser.save();

        const token = generateToken(
            userCreated._id,
            userCreated.usertype
        );

        const { password: _, ...userData } =
            userCreated._doc;

        res.status(201).json({
            ...userData,
            token
        });

    } catch (err) {
        res.status(500).json({
            message: 'Server error'
        });
    }
};