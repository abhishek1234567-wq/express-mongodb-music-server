import musicModel from "../models/music.model.js";
import uploadFile from "../services/storage.service.js";

const createMusic = async (req, res) => {
  const { name } = req.body;
  const artist = req.user;
  const file = req.file.buffer;

  const response = await uploadFile(file);

  const music = await musicModel.create({
    url: response.url,
    name,
    artist: artist._id,
  });

  return res.status(201).json({
    message: "music created successfully",
    music,
  });
};

const getAllMusic = async (req, res) => {
  const musics = await musicModel
    .find()
    .populate("artist", "name email")
    .limit(10);

  return res.status(200).json({
    message: "musics fetched successfully",
    musics,
  });
};

const deleteMusic = async (req, res) => {
  const musicId = req.params.musicId;

  const music = await musicModel.findByIdAndDelete(musicId);

  return res.status(200).json({
    message: "music deleted successfully",
    music,
  });
};

const musicController = {
  createMusic,
  getAllMusic,
  deleteMusic,
};

export default musicController;
