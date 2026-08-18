import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name is required to register a user"],
    unique: [true, "name must be unique"],
    minlength: [6, "name must be 6 characters long"],
  },
  email: {
    type: String,
    required: [true, "email is required to register a user"],
    unique: [true, "email must be unique"],
  },
  password: {
    type: String,
    required: [true, "password must be required to register a user"],
    minlength: [6, "password must be 6 characters long"],
    select: false,
  },
  role: {
    type: String,
    enum: ["user", "artist"],
    default: "user",
  },
});

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const hashedPassword = await bcrypt.hash(this.password, 10);
  this.password = hashedPassword;
  return;
});

const userModel = mongoose.model("user", userSchema);

export default userModel;
