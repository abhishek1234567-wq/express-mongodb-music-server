import albumModel from "../models/album.model.js";

const createAlbum = async (req, res) => {
  const { title, musics } = req.body;
  const artist = req.user;

  const album = await albumModel
    .create({
      title,
      musics,
      artist: artist._id,
    })
    .populate("music", "url name artist");

  return res.status(201).json({
    message: "album created successfully",
    album,
  });
};

const getAlbums = async (req, res) => {
  const albums = await albumModel
    .find()
    .populate("artist", "name email")
    .populate("musics", "url name artist")
    .limit(10);

  return res.status(200).json({
    message: "albums fetched successfully",
    albums,
  });
};

const deleteAlbum = (req, res) => {
  const albumId = req.params.albumId;

  const album = albumModel.findByIdAndDelete(albumId);

  return res.status(200).json({
    message: "album deleted successfully",
    album,
  });
};

const albumController = {
  createAlbum,
  getAlbums,
  deleteAlbum,
};

export default albumController;
