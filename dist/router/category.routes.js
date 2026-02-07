import { Router } from "express";
import { add_category, delete_category, get_all_category, get_one_category, update_category } from "../controller/category.ctrl.js";
import upload from "../utils/multer.js";
import adminAuth from "../middleware/authorization.js";
const categoryRouter = Router();
categoryRouter.get("/get_all_category", get_all_category);
categoryRouter.post("/add_category", adminAuth, upload.single("catePhoto"), add_category);
categoryRouter.get("/get_one_category/:id", get_one_category);
categoryRouter.put("/update_category/:id", adminAuth, upload.single("catePhoto"), update_category);
categoryRouter.delete("/delete_category/:id", adminAuth, delete_category);
export default categoryRouter;
//# sourceMappingURL=category.routes.js.map