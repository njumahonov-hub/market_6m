import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { errorHandler } from "./middleware/error.middleware.js";
import authRouter from "./router/auth.routes.js";
import cookieParser from "cookie-parser";
import categoryRouter from "./router/category.routes.js";
const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;
app.use("/images", express.static("upload/images"));
// ROUTER
app.use(authRouter);
app.use(categoryRouter);
app.use(cookieParser());
app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`server is running at: ${PORT}`);
});
//# sourceMappingURL=main.js.map