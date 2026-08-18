import { Router } from "express";
import authControllers from "../controllers/auth.controller.js";
import * as authMiddlware from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.post("/register", authControllers.register);

authRouter.post("/login", authControllers.login);

authRouter.get("/getMe", authMiddlware.authUser, authControllers.getMe);

export default authRouter;
