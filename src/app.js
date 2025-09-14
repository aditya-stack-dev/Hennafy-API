import express from "express";
import morgan from "morgan";
import cors from "cors";
import routes from "./routes/index.js";
import cookieParser from "cookie-parser";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(errorHandler);

// Routes
app.use("/api", routes);

export default app;
