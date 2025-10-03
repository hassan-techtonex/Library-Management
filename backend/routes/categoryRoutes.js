import express from "express";
import {
  activateCategory,
  addCategory,
  deActivateCategory,
  getAllActiveCategory,
  getAllCategory,
  getCategoryById,
  updateCategory,
} from "../controllers/categoryController.js";
import { authMiddleware } from "../middleware/middleware.js";

const categoryRouter = express.Router();

categoryRouter.post(
  "/category/add",
  authMiddleware(["superAdmin", "admin"]),
  addCategory
);
categoryRouter.post(
  "/category/getAll",
  authMiddleware(["superAdmin", "admin"]),
  getAllCategory
);
categoryRouter.get("/category/getAllActive", getAllActiveCategory);
categoryRouter.get(
  "/category/getById/:paramId",
  authMiddleware(["superAdmin", "admin"]),
  getCategoryById
);
categoryRouter.put(
  "/category/update/:id",
  authMiddleware(["superAdmin", "admin"]),
  updateCategory
);
categoryRouter.patch(
  "/category/deActivate/:paramId",
  authMiddleware(["superAdmin", "admin"]),
  deActivateCategory
);
categoryRouter.patch(
  "/category/activate/:paramId",
  authMiddleware(["superAdmin", "admin"]),
  activateCategory
);

export default categoryRouter;
