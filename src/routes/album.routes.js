import { Router } from "express";

import albumController from "../controllers/album.controller.js";
import * as authMiddleware from "../middlewares/auth.middleware.js";

const albumRouter = Router();

albumRouter.post(
  "/create-album",
  authMiddleware.authArtist,
  albumController.createAlbum,
);

albumRouter.get(
  "/get-albums",
  authMiddleware.authUser,
  albumController.getAlbums,
);

albumRouter.delete(
  "/delete/:albumId",
  authMiddleware.authArtist,
  albumController.deleteAlbum,
);

export default albumRouter;
