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

