import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  image: { type: String, default: "" },
  address: { type: Object, default: { line1: "", line2: "" } },
  gender: { type: String, default: "Not Selected" },
  dob: { type: String, default: "2000-01-01" },
  phone: { type: String, default: "0000000000" },
});

const userModel = mongoose.models.users_prescripto || mongoose.model("users_prescripto", userSchema);

export default userModel;
