import mongoose from "mongoose";

const musicSchema = new mongoose.Schema({
  url: {
    type: String,
    required: [true, "music url is required to create music"],
    unique: true,
  },
  name: {
    type: String,
    required: [true, "music name is required to create music"],
    unique: [true, "music name must be unique"],
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: [true, "artist is required to create user"],
  },
});

const musicModel = mongoose.model("music", musicSchema);

export default musicModel;
