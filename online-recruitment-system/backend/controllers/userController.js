const User = require("../models/User");
const { sendSuccess, sendError } = require("../utils/response");

const normalizeUser = (user) => {
  if (!user) return null;

  return {
    id: user._id,
    _id: user._id,
    name: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    location: user.location,
    headline: user.headline,
    education: user.education,
    experience: user.experience,
    skills: user.skills || [],
    bio: user.bio,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Users fetched successfully", {
      users: users.map(normalizeUser),
    });
  } catch (error) {
    return sendError(res, 500, "Unable to fetch users", error);
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return sendError(res, 404, "User not found");
    }

    return sendSuccess(res, 200, "User fetched successfully", {
      user: normalizeUser(user),
    });
  } catch (error) {
    if (error.name === "CastError") {
      return sendError(res, 400, "Invalid user id");
    }

    return sendError(res, 500, "Unable to fetch user", error);
  }
};

const getCurrentUserProfile = async (req, res) => {
  try {
    return sendSuccess(res, 200, "Profile fetched successfully", {
      user: normalizeUser(req.user),
    });
  } catch (error) {
    return sendError(res, 500, "Unable to fetch profile", error);
  }
};

const updateCurrentUserProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, location, headline, education, experience, skills, bio } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return sendError(res, 404, "User not found");
    }

    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (phone) user.phone = phone;
    if (location) user.location = location;
    if (headline) user.headline = headline;
    if (education) user.education = education;
    if (experience) user.experience = experience;
    if (skills) user.skills = Array.isArray(skills) ? skills : skills.split(",").map((skill) => skill.trim()).filter(Boolean);
    if (bio) user.bio = bio;

    await user.save();

    return sendSuccess(res, 200, "Profile updated successfully", {
      user: normalizeUser(user),
    });
  } catch (error) {
    return sendError(res, 500, "Unable to update profile", error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  getCurrentUserProfile,
  updateCurrentUserProfile,
};
