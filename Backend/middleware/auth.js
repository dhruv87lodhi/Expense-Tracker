import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken';

export default async function authMiddleware(req, res, next) {
    // grab the token
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Not authorized or token missing",
        })
    }

    const token = authHeader.split(" ")[1];

    // to verify token
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(payload.id).select("-password");
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            })
        }

        req.user = user;
        next();

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Token invalid or expired",
        })
    }
}