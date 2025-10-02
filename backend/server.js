import express from "express";
import connectDB from "./config/connectDB.js";
import dotenv from "dotenv";
import categoryRouter from "./routes/categoryRoutes.js";
import cors from "cors";
import bookRouter from "./routes/bookRoutes.js";
import rolesRouter from "./routes/rolesRoute.js";
import userRouter from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
// inject .env file
dotenv.config();

const server = express();
server.use(cookieParser());
server.use(helmet()); // Middleware security in express
server.use(morgan("dev")); // Logging the requests
server.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true, // set the cookie
  })
);
server.use(express.json());

const PORT = 5000;

connectDB();
server.use("/api", categoryRouter);
server.use("/api", bookRouter);
server.use("/api", rolesRouter);
server.use("/api", userRouter);
server.listen(PORT, () => {
  console.log("Server is listing on port 5000");
});
