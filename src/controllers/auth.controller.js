import userModel from "../models/user.model.js";
import generateAuthToken from "../utils/generateAuthToken.js";

const register = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "name, email, password is required to register user",
    });
  }

  const isAlreadyExists = await userModel.findOne({
    $or: [{ name }, { email }],
  });

  if (isAlreadyExists) {
    return res.status(409).json({
      message: "name, email already exists",
    });
  }

  const user = await userModel.create({
    name,
    email,
    password,
    role: role ? role : "user",
  });

  const token = generateAuthToken(user);

  res.cookie("token", token);

  return res.status(201).json({
    message: "user registered successfully",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

const login = async (req, res) => {
  const { name, email, password } = req.body;

  const user = await userModel
    .findOne({
      $or: [{ name }, { email }],
    })
    .select("+password");

  if (!user) {
    return res.status(401).json({
      message: "invalid name, email or password",
    });
  }

  const isValidPassword = await user.comparePassword(password);

  if (!isValidPassword) {
    return res.status(401).json({
      message: "invalid name, email or password",
    });
  }

  const token = generateAuthToken(user);

  res.cookie("token", token);

  return res.status(200).json({
    message: "user logged in successfully",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

const getMe = async (req, res) => {
  const user = req.user;

  return res.status(200).json({
    message: "user fetched successfully",
    user,
  });
};

const authControllers = {
  register,
  login,
  getMe,
};

export default authControllers;
