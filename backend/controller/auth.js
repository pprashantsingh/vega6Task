const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.signUp = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(req.file?.filename, "req.file?.filename")
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            email,
            password: hashedPassword,
            profileImage: req.file?.filename
        });
        await user.save();
        res.json({ msg: "User Registered" });
    } catch (error) {
        res.status(500).send({ err: error })
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "User not found" });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token, user, msg: "login successfully" });
    } catch (error) {
        res.status(500).send({ err: error })
    }
}

exports.profileImg = async (req, res) => {
    try {
        console.log(req.id,"check")
        const user = await User.findById(req.id).select("profileImage");
        res.json(user);
    } catch (error) {
        res.status(500).send({ err: error })
    }
}