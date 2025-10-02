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

const categoryRouter = express.Router();

categoryRouter.post("/category/add", addCategory);
categoryRouter.post("/category/getAll", getAllCategory);
categoryRouter.get("/category/getAllActive", getAllActiveCategory);
categoryRouter.get("/category/getById/:paramId", getCategoryById);
categoryRouter.put("/category/update/:id", updateCategory);
categoryRouter.patch("/category/deActivate/:paramId", deActivateCategory);
categoryRouter.patch("/category/activate/:paramId", activateCategory);

export default categoryRouter;
