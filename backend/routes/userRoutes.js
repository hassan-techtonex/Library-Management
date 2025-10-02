import express from "express";
import { loginUser, userSignUp } from "../controllers/userController.js";
import User from "../models/userModel.js";
import { authMiddleware } from "../middleware/middleware.js";

const userRouter = express.Router();
userRouter.post("/user/addUser", userSignUp("user"));
userRouter.post("/user/addAdmin", authMiddleware, userSignUp("admin"));
userRouter.post("/user/login", loginUser);

export default userRouter;
