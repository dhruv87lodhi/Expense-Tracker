import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

const TOKEN_EXPIRES = '24h';

const createToken = (userid) => {
    return jwt.sign({ id: userid }, process.env.JWT_SECRET, { expiresIn: TOKEN_EXPIRES });
}

// to signup the user

export async function registerUser(req, res) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All feilds are required",
        })
    }

    if (!validator.isEmail(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email"
        })
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must have atleast 8 characters"
        })
    }

    try {
        if (await userModel.findOne({ email })) {
            return res.status(400).json({
                success: false,
                message: "Email already in used",
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            name,
            email,
            password: hashedPassword,
        })

        const token = createToken(user._id);

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            }
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server side error"
        })
    }
}

// to login the user

export async function loginUser(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "All feilds are required",
        })
    }

    try {
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password",
            })
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password",
            })
        }

        const token = createToken(user._id);

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server side error"
        })
    }
}

// to get the user

export async function getCurrentUser(req, res) {
    try {
        const user = await userModel.findById(req.user._id).select("-password");

        if (!user) {
            res.status(400).json({
                success: false,
                message: "User not found"
            })
        }

        res.json({
            success: true,
            user,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server side error"
        });
    }
}

// to update the user profile

export async function updateProfile(req, res) {
    const {name, email} = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Email and name are required",
        })
    }

    if (!validator.isEmail(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email"
        })
    }

    try {
        const exsists = await userModel.findOne({email, _id: {$ne: req.user._id}});
        
        if(exsists) {
            res.status(409).json({
                success: false,
                message: "email in already used",
            })
        }

        const user = await userModel.findByIdAndUpdate(req.user._id,
            { name, email},
            { new: true, runValidators: true}
        ).select("name email");

        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.json({
            success: true,
            message: "Profile updated",
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server side error"
        });
    }

}

// to update user password

export async function updatePassword(req, res) {
    const {oldPassword, newPassword} = req.body;

    if(!oldPassword || !newPassword) {
        return res.status(400).json({
            success: false,
            message: "all feild are required",
        })
    }

    if(newPassword.length < 8) {
        return res.status(400).json({
            success: false,
            message: "password should have at least 8 characters",
        })
    }

    try {
        const user = await userModel.findById(req.user._id).select("password");

        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        const match = await bcrypt.compare(oldPassword, user.password);

        if(!match) {
            res.status(400).json({
                success: false,
                message: "wrong password",
            })
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.json({
            success: true,
            message: "password changed",
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server side error"
        });
    }
}