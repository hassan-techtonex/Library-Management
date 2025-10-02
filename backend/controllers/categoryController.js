import categoryValidator from "../validators/categoryValidator.js";
import { Category } from "../models/category.js";

export const getAllCategory = async (req, res) => {
  const currentPage = req?.body?.currentPage || 1;
  const pageSize = req?.body?.pageSize || 10;
  console.log(req.body);
  console.log(currentPage);
  console.log(pageSize);
  try {
    const categories = await Category.find()
      .limit(pageSize)
      .skip((currentPage - 1) * pageSize);
    const totalRecords = await Category.countDocuments();
    const recordsFiltered = categories.length;
    const pages = Math.ceil(totalRecords / pageSize);
    return res
      .status(200)
      .json({ categories, totalRecords, recordsFiltered, pages });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const addCategory = async (req, res) => {
  const { error } = categoryValidator(req.body);
  if (error) {
    return res.status(400).json({
      message: "validation error",
      details: error?.details[0]?.message,
    });
  }
  try {
    const category = new Category({
      name: req.body.name,
    });
    await category.save();

    // ✅ Always return JSON (with status)
    return res.status(201).json({
      message: "Category added successfully",
      data: category,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server Error Occurred", details: error.message });
  }
};

export const getAllActiveCategory = async (req, res) => {
  try {
    const category = await Category.find({ validFlag: true });
    const newCategory = category.map((value) => {
      return {
        value: value._id,
        label: value.name,
      };
    });
    return res.status(200).json(newCategory);
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const getCategoryById = async (req, res) => {
  const paramId = req.params.paramId;
  if (!paramId) {
    return res.status(400).json({ message: "Id is Required" });
  }
  try {
    const category = await Category.findById(paramId);
    return res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const updateCategory = async (req, res) => {
  const id = req.params.id;
  console.log("id", id);
  if (!id) {
    return res.status(400).json({ message: "Bad Request Error" });
  }
  const { error } = categoryValidator(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation Error",
      details: error.details[0].message,
    });
  }
  try {
    const data = await Category.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!data) {
      return res.status(404).json({ message: "Category Not Found" });
    }
    return res.status(200).json({ message: "Updated Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured", details: error });
  }
};

export const deActivateCategory = async (req, res) => {
  const id = req.params.paramId;
  if (!id) {
    res.status(400).json({ message: "Id is Required" });
  }
  try {
    const data = await Category.findByIdAndUpdate(
      id,
      {
        $set: { validFlag: false },
      },
      { new: true, runValidators: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Category not Found" });
    }
    return res.status(200).json({ message: "Deactivated Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", details: error });
  }
};

export const activateCategory = async (req, res) => {
  const id = req.params.paramId;
  if (!id) {
    res.status(400).json({ message: "Id is Required" });
  }
  try {
    const data = await Category.findByIdAndUpdate(
      id,
      {
        $set: { validFlag: true },
      },
      { new: true, runValidators: true }
    );
    console.log("Data", data);
    if (!data) {
      return res.status(404).json({ message: "Category not Found" });
    }
    return res.status(200).json({ message: "Activated Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", details: error });
  }
};
