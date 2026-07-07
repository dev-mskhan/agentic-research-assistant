import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { required } from "zod/mini";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name must be provided"],
  },
  email: {
    type: String,
    required: [true, "email must be provided"],
    unique: true,
    lowercase: true,
    trim: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  password: {
    type: String,
    required: [true, "password must be provided"],
    minlength: 8,
    maxlength: 32,
  },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  return;
});

const User = mongoose.model("User", userSchema);
export default User;
