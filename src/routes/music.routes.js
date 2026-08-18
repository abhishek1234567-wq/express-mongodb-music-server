import { Router } from "express";
import musicController from "../controllers/music.controller.js";
import * as authMiddleware from "../middlewares/auth.middleware.js";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

const musicRouter = Router();

musicRouter.post(
  "/create-music",
  authMiddleware.authArtist,
  upload.single("music"),
  musicController.createMusic,
);

musicRouter.get(
  "/get-musics",
  authMiddleware.authUser,
  musicController.getAllMusic,
);

musicRouter.delete(
  "/delete/:musicId",
  authMiddleware.authArtist,
  musicController.deleteMusic,
);

export default musicRouter;
