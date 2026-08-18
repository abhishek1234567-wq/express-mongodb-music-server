import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const IMAGEKIT_PRIVATE_KEY = process.env.IMAGEKIT_PRIVATE_KEY;

if (!MONGO_URI) {
  throw new Error("MONGO_URI is not present in environmental variables");
}

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not present in environmental variables");
}

if (!IMAGEKIT_PRIVATE_KEY) {
  throw new Error(
    "IMAGEKIT_PRIVATE_KEY is not present in environmental variables",
  );
}

const config = {
  MONGO_URI,
  JWT_SECRET,
  IMAGEKIT_PRIVATE_KEY,
};

export default config;
