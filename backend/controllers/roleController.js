import Roles from "../models/roleModel.js";
import roleValidator from "../validators/roleValidator.js";

export const addRole = async (req, res) => {
  const { error } = roleValidator(req.body);
  if (error) {
    res.status(400).json({
      message: "Validation Error Occured",
      details: error.details.map((err) => err.message),
    });
  }
  try {
    const role = new Roles(req.body);
    await role.save();
    res.status(201).json({ message: "Role Created Successfully", role: role });
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured" });
  }
};

export const getAllRoles = async (req, res) => {
  try {
    const data = await Roles.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Server Error Occured" });
  }
};
