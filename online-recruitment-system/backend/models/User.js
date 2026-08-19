const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    role: {
      type: String,
      enum: ["applicant", "admin"],
      default: "applicant",
    },
    location: {
      type: String,
      default: "Not provided",
    },
    headline: {
      type: String,
      default: "CareerBridge applicant",
    },
    education: {
      type: String,
      default: "Not specified",
    },
    experience: {
      type: String,
      default: "Not specified",
    },
    skills: {
      type: [String],
      default: [],
    },
    bio: {
      type: String,
      default: "CareerBridge applicant.",
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toSafeObject = function () {
  const user = this.toObject();
  delete user.password;

  return {
    id: user._id,
    ...user,
    _id: undefined,
  };
};

module.exports = mongoose.model("User", userSchema);
