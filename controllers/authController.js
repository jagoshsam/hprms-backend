const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

function generateToken(admin) {
    return jwt.sign(
        { id: admin._id, email: admin.email },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
}

exports.registerAdmin = async function registerAdmin(req, res) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const exists = await Admin.findOne({ email });
    if (exists) {
        return res.status(400).json({ success: false, message: "Email already used" });
    }

    const admin = new Admin({ name, email, password });
    await admin.save();

    const token = generateToken(admin);

    res.json({
        success: true,
        data: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            token
        }
    });
};

exports.loginAdmin = async function loginAdmin(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
        return res.status(400).json({ success: false, message: "Invalid email" });
    }

    // Compare hashed password
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
        return res.status(400).json({ success: false, message: "Invalid password" });
    }

    const token = generateToken(admin);

    res.json({
        success: true,
        data: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            token
        }
    });
};

