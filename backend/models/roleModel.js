import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
    },
    validFlag: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Roles = mongoose.model("Roles", roleSchema);
export default Roles;
