import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { errorHandler } from "./middleware/error.middleware.js"
import authRouter from "./router/auth.routes.js"
import cookieParser from "cookie-parser"
import categoryRouter from "./router/category.routes.js"
import productRouter from "./router/product.routes.js"
import orderRouter from "./router/order.routes.js"
import savedRouter from "./router/saved.routes.js"
import profileRouter from "./router/profil.routes.js"
import swaggerUi from "swagger-ui-express";
import fs from "fs";
import yaml from "js-yaml";
import path from "path";


const app = express()
dotenv.config()
app.use(cors())
app.use(express.json())
app.use(cookieParser())
const PORT= process.env.PORT || 3000

app.use("/images", express.static("upload/images"))


// ROUTER
app.use(authRouter)
app.use(categoryRouter)
app.use(productRouter)
app.use(orderRouter)
app.use(savedRouter)
app.use(profileRouter)


const swaggerDocument = yaml.load(
  fs.readFileSync(path.join(process.cwd(), "./docs/doc.yml"), "utf8")
) as any;

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(errorHandler)
app.listen(PORT, () => {
    console.log(`server is running at: ${PORT}`);
})