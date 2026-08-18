import mongoose from "mongoose";

const albumSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "album name is required to create a album"],
    unique: [true, "album name must be unique"],
  },
  musics: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "music",
      required: [true, "music is required to create a album"],
    },
  ],
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: [true, "artist is required to create album"],
  },
});

const albumModel = mongoose.model("albums", albumSchema);

export default albumModel;
