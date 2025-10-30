import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router();

// POST /api/users/signup (Create a new user)
router.post("/signup", async (req, res) => {
    try {
        console.log("[API] Received POST request for /api/users/signup");
        const { name, email, password, phone, role } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log(`[API] Signup failed: Email '${email}' already exists.`);
            return res.status(400).json({ message: "User with this email already exists." });
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({ name, email, password: hashedPassword, phone, role });
        await user.save();

        console.log(`[API] Signup successful: User '${name}' created with email '${email}'.`);
        // Don't send the password back
        res.status(201).json({ message: "User created successfully!", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        console.error("[API] Error during signup:", err.message);
        res.status(500).json({ error: err.message });
    }
});

// POST /api/users/login
router.post("/login", async (req, res) => {
    try {
        console.log("[API] Received POST request for /api/users/login");
        const { email, password } = req.body;

        // Check for hardcoded admin credentials
        if (email === 'ayeza@gmail.com' && password === 'ayeza@1234') {
            console.log(`[API] Admin login successful for email '${email}'.`);
            return res.json({
                message: "Admin logged in successfully!",
                user: {
                    id: 'admin_user_01',
                    name: 'Admin',
                    email: 'ayeza@gmail.com',
                    role: 'admin'
                }
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            console.log(`[API] Login failed: No user found with email '${email}'.`);
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log(`[API] Login failed: Password incorrect for email '${email}'.`);
            return res.status(400).json({ message: "Invalid credentials" });
        }

        console.log(`[API] Login successful: User '${user.name}' logged in.`);
        res.json({ message: "Logged in successfully!", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        console.error("[API] Error during login:", err.message);
        res.status(500).json({ error: err.message });
    }
});

// GET /api/users (Get all users)
router.get("/", async (req, res) => {
    const users = await User.find().select("-password"); // Exclude passwords from the result
    res.json(users);
});

export default router;