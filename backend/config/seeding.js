import Roles from "../models/roleModel.js";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";
export const seed = async () => {
  const role = await Roles.countDocuments();
  if (role < 3) {
    const roles = ["superAdmin", "admin", "user"];

    try {
      for (const role of roles) {
        const currentRole = await Roles.findOne({ name: role });
        if (!currentRole) {
          const newRole = new Roles({ name: role });
          await newRole.save();
          console.log(`${role} role created successfully`);
        }
      }
    } catch (error) {
      console.log("seed", error);
    }
  }
  const adminRole = await Roles.findOne({ name: "superAdmin" });
  const user = await User.findOne({ role: adminRole._id });

  if (!user) {
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash("Abc@1234", salt);
    const newUser = new User({
      firstname: "super",
      lastname: "admin",
      username: "superAdmin",
      email: "admin@admin.com",
      password: hashPassword,
      role: adminRole._id,
    });
    await newUser.save();
    console.log(`Super Admin Created Successfully`);
  } else {
    console.log("Skiping Seeding");
  }
};
