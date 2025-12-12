import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      tirm: true,
      lowercase: true,
    },

    email: {
      type: String,
      required: [true, "email is requered "],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/.*\@.+\..+/, "Please enter the valid emial addresh"],
    },
    employeesId: {
      type: Number,
      required: true,
      unique: true,
    },
    department: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
const User = mongoose.model("employees", userSchema);

export default User;
