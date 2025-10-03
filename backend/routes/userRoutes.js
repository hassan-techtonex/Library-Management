import express from "express";
import {
  getAllUsers,
  loginUser,
  userSignUp,
} from "../controllers/userController.js";
import { authMiddleware } from "../middleware/middleware.js";

const userRouter = express.Router();
userRouter.post("/user/addUser", userSignUp("user"));
userRouter.post(
  "/user/addAdmin",
  authMiddleware(["admin"]),
  userSignUp("admin")
);
userRouter.post("/user/login", loginUser);
userRouter.get("/user/getAll", authMiddleware(["superAdmin"]), getAllUsers);
export default userRouter;
