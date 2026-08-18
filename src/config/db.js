import mongoose, { mongo } from "mongoose";
import config from "../config/config.js";

async function connectToDB() {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("connected to DB");
  } catch (error) {
    console.log("Error while connecting with DB : ", error);
    process.exit(1);
  }
}

export default connectToDB;
