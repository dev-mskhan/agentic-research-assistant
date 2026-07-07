import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import authRouter from "./modules/auth/auth.routes.js";
import conversationRouter from "./modules/conversation/conversation.routes.js";
import errorHandler from "./shared/middlewares/error-handler.middleware.js";
import connectDB from "./config/mongodb.js";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(cookieParser(process.env.COOKIE_SECRET));

app.use("/api/auth", authRouter);
app.use("/api/conversations", conversationRouter);

app.use(errorHandler);

(async () => {
  await connectDB();
  app.listen(3000, () => {
    console.log("server is running on port 3000");
  });
})();
