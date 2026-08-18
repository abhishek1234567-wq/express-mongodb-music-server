import express from "express";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());

/**
 * import authRouter to use authentication routes
 */
import authRouter from "./routes/auth.routes.js";

/**
 * import musicRouter to use musicRoutes
 */
import musicRouter from "./routes/music.routes.js";

/**
 * import albumRouter to use album routes
 */
import albumRouter from "./routes/album.routes.js";

/**
 * used authentication routes here
 */
app.use("/api/auth", authRouter);

/**
 * used musicRoutes here
 */
app.use("/api/music", musicRouter);

/**
 * used albumRouter here
 */
app.use("/api/album", albumRouter);


// 404 request handler
app.use("/", (req, res) => {
  res.status(404).json({
    message: `Requested ${req.originalUrl} URL Not Found`,
  });
});

export default app;
