const jwt = require("jsonwebtoken");
const User = require("../models/user");


const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id)

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found."
            });
        }
        console.log(user,"user")
        req.id = user._id;

        next();

    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Token expired. Please login again."
            });
        }

        return res.status(401).json({
            success: false,
            message: "Invalid token."
        });
    }
}

module.exports = authMiddleware;
