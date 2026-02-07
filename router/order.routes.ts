
import {Router, type RequestHandler} from "express"
import {  add_order, delete_order, get_myall_orders, update_order } from "../controller/order.ctr.js"
import authUser from "../middleware/authorization.user.js"


const orderRouter: Router = Router()


orderRouter.get("/get_myall_orders", authUser, get_myall_orders as RequestHandler)
orderRouter.post("/add_order", authUser, add_order as RequestHandler)
orderRouter.put("/update_order/:id", authUser, update_order as RequestHandler)
orderRouter.delete("/delete_order/:id", authUser, delete_order as RequestHandler)



export default orderRouter