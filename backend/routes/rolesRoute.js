import express from "express";
import { addRole, getAllRoles } from "../controllers/roleController.js";

const rolesRouter = express.Router();

rolesRouter.post("/roles/add", addRole);
rolesRouter.get("/roles/getAll", getAllRoles);

export default rolesRouter;
