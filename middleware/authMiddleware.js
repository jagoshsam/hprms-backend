const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

async function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.admin = await Admin.findById(payload.id).select('-password');
        if (!req.admin) {
            return res.status(401).json({ success: false, message: 'Invalid token' });
        }
        next();
    } catch (err) {
        return res.status(401).json({ success:false, message:'Token invalid or expired' });
    }
}

module.exports = { requireAuth };
