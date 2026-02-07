
import {Router, type RequestHandler} from "express"
import { add_category, delete_category, get_all_category, get_one_category, update_category } from "../controller/category.ctrl.js"
import upload from "../utils/multer.js"
import adminAuth from "../middleware/authorization.js"
import authUser from "../middleware/authorization.user.js"
import { categorySchema } from "../validator/categoty.validator.js"
import { validate } from "../middleware/validator.middleware.js"



const categoryRouter: Router = Router()


categoryRouter.get("/get_all_category",authUser, get_all_category  as RequestHandler)
categoryRouter.post("/add_category", adminAuth,  upload.single("catePhoto"), validate(categorySchema.create), add_category  as RequestHandler)
categoryRouter.get("/get_one_category/:id", authUser, get_one_category  as RequestHandler)
categoryRouter.put("/update_category/:id", adminAuth,  upload.single("catePhoto"),validate(categorySchema.update), update_category  as RequestHandler)
categoryRouter.delete("/delete_category/:id", adminAuth, delete_category  as RequestHandler)


export default categoryRouter
