import express from "express";
import {
  activateBook,
  createBook,
  deActivateBook,
  getAllActiveBooks,
  getAllBooks,
  getAllBooksByCategortId,
  getBookById,
  updateBook,
} from "../controllers/bookController.js";
import { authMiddleware } from "../middleware/middleware.js";

const bookRouter = express.Router();

bookRouter.post(
  "/book/add",
  authMiddleware(["superAdmin", "admin"]),
  createBook
);
bookRouter.post(
  "/book/getAll",
  authMiddleware(["superAdmin", "admin"]),
  getAllBooks
);
bookRouter.get("/book/getAllByCategoryId/:categoryId", getAllBooksByCategortId);
bookRouter.get("/book/getById/:bookId", getBookById);
bookRouter.put(
  "/book/updateBook/:id",
  authMiddleware(["superAdmin", "admin"]),
  updateBook
);
bookRouter.get("/book/getAllActive", getAllActiveBooks);
bookRouter.put(
  "/book/deActivateBook/:id",
  authMiddleware(["superAdmin", "admin"]),
  deActivateBook
);
bookRouter.put(
  "/book/activateBook/:id",
  authMiddleware(["superAdmin", "admin"]),
  activateBook
);
export default bookRouter;
