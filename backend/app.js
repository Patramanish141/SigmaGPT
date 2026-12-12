import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import chatRoutes from "./routes/chat.js";
import authRoute from "./routes/AuthRoute.js";

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "http://52.65.178.187"],
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());

app.use("/api", chatRoutes);
app.use("/", authRoute);

export default app;
