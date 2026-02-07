
import {Router, type RequestHandler} from "express"
import upload from "../utils/multer.js"
import adminAuth from "../middleware/authorization.js"
import { add_product, delete_product, get_all_product, get_one_product, update_product } from "../controller/product.ctrl.js"
import authUser from "../middleware/authorization.user.js"
import { productSchema } from "../validator/product.validator.js"
import { validate } from "../middleware/validator.middleware.js"


const productRouter: Router = Router()


productRouter.get("/get_all_product", authUser, get_all_product  as RequestHandler)
productRouter.post("/add_product", adminAuth,  upload.array("images", 4), validate(productSchema.create), add_product  as RequestHandler)
productRouter.get("/get_one_product/:id", authUser, get_one_product  as RequestHandler)
productRouter.put("/update_product/:id", adminAuth,  upload.array("images", 4), validate(productSchema.update), update_product  as RequestHandler)
productRouter.delete("/delete_product/:id", adminAuth, delete_product  as RequestHandler)


export default productRouter
