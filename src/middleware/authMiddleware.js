import jwt from "jsonwebtoken";
import {prisma} from "../config/db.js";

const authMiddleware = async (req, res, next) => {
    console.log('authMiddleware called');

    const token = req.cookies?.jwt || req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
        });
        if (!user) {
            return res.status(401).json({ error: 'Invalid token: User not found' });
        }
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token: ' + error.message });
    }
}

export {authMiddleware} ;