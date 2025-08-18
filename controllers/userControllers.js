const bcrypt = require("bcrypt");
const userModel = require("../models/userSchema");
const generateUserId = require("../utils/genrateUser");
const jwt = require("jsonwebtoken");

// creating user
exports.createUser = async (req, res) => {
  try {
    let { name, email, phoneNumber, role, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required" });
    }

    // Check if user already exists
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists!" });
    }
    console.log(name);
    // Generate unique username
    const userName = generateUserId(name);
    console.log(userName);

    // Hash the password
    const salt = await bcrypt.genSalt(12);
    const hashPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = await userModel.create({
      name,
      email,
      phoneNumber,
      role,
      password: hashPassword,
      userName,
    });

    return res.status(201).json({ success: true, data: newUser });
  } catch (err) {
    console.error("Create User Error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "email and password are required" });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is deactivated. Please contact admin.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid password" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      user,
      token, // optional
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


exports.updateUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const updateFields = req.body;

    const updatedUser = await userModel.findOneAndUpdate(
      { _id: userId },
      updateFields,
      { new: true }
    );

    if (!updatedUser) {
      return res
        .status(404)
        .json({ message: "User not found or unauthorized" });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser, // ✅ fix here
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const deletedUser = await userModel.findByIdAndDelete(req.user.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
      message: "Your account has been deleted successfully",
      data: deletedUser,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

