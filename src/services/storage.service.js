import ImageKit from "@imagekit/nodejs";
import config from "../config/config.js";

const client = new ImageKit({
  privateKey: config.IMAGEKIT_PRIVATE_KEY,
});

const uploadFile = async (file) => {
  const compatibleFile = file.toString("base64");
  const response = await client.files.upload({
    file: compatibleFile,
    fileName: "_music" + Date.now(),
    folder: "/musics",
  });

  return response;
};

export default uploadFile;
