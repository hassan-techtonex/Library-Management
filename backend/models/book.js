import mongoose from "mongoose";

const bookModel = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  author: {
    type: String,
    required: true,
    unique: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  validFlag: {
    type: Boolean,
    default: true,
  },
  publishedYear: {
    type: Number,
    required: true,
  },
});

const Book = mongoose.model("Book", bookModel);

export { Book };
