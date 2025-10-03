import Roles from "../models/roleModel.js";
import User from "../models/userModel.js";
import loginValidator from "../validators/loginValidator.js";
import userValidator from "../validators/userValidator.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";
const generateToken = (user) => {
  const payload = { id: user._id, username: user.username, role: user.role };
  return jwt.sign(payload, process.env.JWT_TOKEN, { expiresIn: "1h" });
};
export const userSignUp = (type) => async (req, res) => {
  // 1. Validate user input
  const { error } = userValidator(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation Error",
      details: error.details.map((err) => err.message),
    });
  }
  try {
    // 2. Find default role
    const role = await Roles.findOne({ name: type });
    if (!role) {
      return res.status(400).json({ message: "Default role not found" });
    } else if (role.name === "superAdmin") {
      return res.status(400).json({ message: "superAdmin is already created" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    const userData = {
      ...req.body,
      password: hashedPassword,
      role: role._id,
    };
    const body = new User(userData);
    await body.save();

    res.status(201).json({
      message: "User has been registered successfully",
      details: body,
    });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Server error Occurred", details: error });
  }
};

export const loginUser = async (req, res) => {
  const { error } = loginValidator(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation error",
      details: error?.details[0]?.message,
    });
  }
  try {
    const userName = await User.findOne({
      username: req.body.username,
      validFlag: true,
    }).populate("role", "name");
    console.log("userName", userName);
    if (!userName) {
      return res
        .status(401)
        .json({ message: "Incorrect UserName OR User is not Active" });
    }

    const password = await bcrypt.compare(req.body.password, userName.password);
    if (!password) {
      return res.status(401).json({ message: "Incorrect Password" });
    }
    // const role = await Roles.findOne({ _id: userName.role });
    const payload = {
      _id: userName._id,
      username: userName.username,
      role: userName.role.name,
    };
    const token = generateToken(payload);
    res.setHeader(
      "Set-Cookie",
      serialize("BMSToken", token, {
        path: "/",
        httpOnly: false,
        maxAge: 60 * 60,
        sameSite: "strict",
        secure: false,
      })
    );
    res.status(200).json({ message: "Login Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", details: error });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    // 1. Find the role id for "user"
    const userRole = await Roles.findOne({ name: "user" });

    if (!userRole) {
      return res.status(404).json({ message: "User role not found" });
    }

    // 2. Find all users with that role id
    const users = await User.find({
      role: userRole._id,
      validFlag: true,
    }).populate("role", "name"); // optional: shows role name instead of just id

    return res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server Error Occurred", details: error });
  }
};
