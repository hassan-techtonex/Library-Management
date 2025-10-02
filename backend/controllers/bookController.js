import { Book } from "../models/book.js";
import { Category } from "../models/category.js";
import bookValidator from "../validators/bookValidator.js";
export const createBook = async (req, res) => {
  const { error } = bookValidator(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation Error Occured",
      details: error.details.map((err) => err.message),
    });
  }
  try {
    const newBook = new Book(req.body);
    await newBook.save();
    res
      .status(201)
      .json({ message: "Book created successfully", book: newBook });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const updateBook = async (req, res) => {
  const params = req.params.id;
  if (!params) {
    return res.status(400).json({ message: "Id Book Id Required" });
  }
  const { error } = bookValidator(req.body);
  if (error) {
    return res.status(400).json({
      message: "All Fields are Required",
      details: error.details.map((value) => value.message),
    });
  }
  try {
    const book = await Book.findByIdAndUpdate(
      params,
      { $set: req.body },
      { new: true }
    );
    if (!book) {
      return res.status(404).json({ message: "Category Not Found" });
    }
    res.status(201).json({ message: "Updated Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured" });
  }
};

export const getAllBooks = async (req, res) => {
  const currentPage = req?.body?.currentPage || 1;
  const pageSize = req?.body?.pageSize || 10;
  console.log(req.body);
  console.log(currentPage);
  console.log(pageSize);
  try {
    const books = await Book.find()
      .populate("category", "name")
      .limit(pageSize)
      .skip((currentPage - 1) * pageSize);
    const totalRecords = await Book.countDocuments(); // Total Records
    const recordsFiltered = books.length;
    const pages = Math.ceil(totalRecords / pageSize);

    res.status(200).json({ books, totalRecords, recordsFiltered, pages });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const getAllBooksByCategortId = async (req, res) => {
  const params = req.params.categoryId;

  if (!params) {
    return res.status(400).json({ message: "Category Id is Required" });
  }
  try {
    const books = await Book.find({ category: params });
    const categoryName = await Category.findById(params);
    res.status(200).json({ books: books, categoryName: categoryName.name });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const getBookById = async (req, res) => {
  const params = req.params.bookId;
  if (!params) {
    return res.status(400).json({ message: "Book Id required" });
  }
  try {
    const book = await Book.findById(params);
    if (!book) {
      return res.status(404).json({ message: "No Book Found", details: book });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const getAllActiveBooks = async (req, res) => {
  try {
    const book = await Book.find({ validFlag: true });

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured" });
  }
};

export const deActivateBook = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Book Id Required" });
  }
  try {
    const book = await Book.findByIdAndUpdate(
      id,
      { $set: { validFlag: false } },
      { new: true, runValidators: true }
    );
    if (!book) {
      return res.status(404).json({ message: "No Book Found" });
    }
    res.status(201).json({ message: "DeActivated Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured" });
  }
};

export const activateBook = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Book Id Required" });
  }
  try {
    const book = await Book.findByIdAndUpdate(
      id,
      { $set: { validFlag: true } },
      { new: true, runValidators: true }
    );
    if (!book) {
      return res.status(404).json({ message: "No Book Found" });
    }
    res.status(201).json({ message: "Activated Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured" });
  }
};
