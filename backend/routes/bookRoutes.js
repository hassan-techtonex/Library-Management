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

bookRouter.post("/book/add", authMiddleware, createBook);
bookRouter.post("/book/getAll", getAllBooks);
bookRouter.get("/book/getAllByCategoryId/:categoryId", getAllBooksByCategortId);
bookRouter.get("/book/getById/:bookId", getBookById);
bookRouter.put("/book/updateBook/:id", updateBook);
bookRouter.get("/book/getAllActive", getAllActiveBooks);
bookRouter.put("/book/deActivateBook/:id", deActivateBook);
bookRouter.put("/book/activateBook/:id", activateBook);
export default bookRouter;
