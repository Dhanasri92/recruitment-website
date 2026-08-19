const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { sendSuccess, sendError } = require("../utils/response");

const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const register = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, password } = req.body;

    if (!firstName || !lastName || !email || !phone || !password) {
      return sendError(res, 400, "Please fill in all required fields");
    }

    if (password.length < 8) {
      return sendError(res, 400, "Password must be at least 8 characters long");
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return sendError(res, 409, "User already exists with this email");
    }

    const user = await User.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone,
      password,
      role: "applicant",
    });

    const token = generateToken(user._id);

    return sendSuccess(res, 201, "User registered successfully", {
      token,
      user: { id: user._id, name: `${user.firstName} ${user.lastName}`, email: user.email, role: user.role },
    });
  } catch (error) {
    return sendError(res, 500, "Unable to register user", error);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 400, "Email and password are required");
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return sendError(res, 401, "Invalid email or password");
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return sendError(res, 401, "Invalid email or password");
    }

    const token = generateToken(user._id);

    return sendSuccess(res, 200, "Login successful", {
      token,
      user: { id: user._id, name: `${user.firstName} ${user.lastName}`, email: user.email, role: user.role },
    });
  } catch (error) {
    return sendError(res, 500, "Unable to log in", error);
  }
};

const getCurrentUser = async (req, res) => {
  try {
    return sendSuccess(res, 200, "User fetched successfully", {
      user: {
        id: req.user._id,
        name: `${req.user.firstName} ${req.user.lastName}`,
        email: req.user.email,
        role: req.user.role,
        phone: req.user.phone,
        location: req.user.location,
        headline: req.user.headline,
        education: req.user.education,
        experience: req.user.experience,
        skills: req.user.skills,
        bio: req.user.bio,
      },
    });
  } catch (error) {
    return sendError(res, 500, "Unable to fetch current user", error);
  }
};

module.exports = { register, login, getCurrentUser };
