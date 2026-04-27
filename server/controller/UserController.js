const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/mailer");

// Send verification mail
const sendVerificationMail = async (to, fullName, token) => {
  const verifyUrl = `${process.env.SERVER_URL}:${process.env.SERVER_PORT}/api/verify/${token}`;
  const html = `
    <h2>Welcome, ${fullName}!</h2>
    <p>Please verify your email by clicking the button below:</p>
    <a href="${verifyUrl}" 
       style="display:inline-block;padding:10px 20px;background:#4CAF50;color:#fff;text-decoration:none;border-radius:5px;">
       Verify Email
    </a>
  `;
  await sendEmail(to, "Verify your email", html);
};

// Register
const register = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      address,
      age,
      gender,
      phone,
      role,
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      address,
      age,
      gender,
      phone,
      role,
      verified: false,
      verificationToken,
    });

    await newUser.save();
    await sendVerificationMail(
      email,
      `${firstName} ${lastName}`,
      verificationToken
    );

    res.status(201).json({
      message: "User registered successfully. Please verify your email.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Login
const login = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const user = await User.findOne({ email, role });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    if (!user.verified)
      return res
        .status(403)
        .json({ message: "Email not verified. Please verify your email." });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { register, login };
