
import {Router, type RequestHandler} from "express"
import authUser from "../middleware/authorization.user.js"
import { get_my_saved_products, toggle_saved } from "../controller/saved.ctr.js"


const savedRouter: Router = Router()


savedRouter.post("/saved", authUser, toggle_saved as RequestHandler)
savedRouter.get("/get_myall_saved", authUser, get_my_saved_products as RequestHandler);



export default savedRouter