
import { Router, type RequestHandler } from "express";
import authUser from "../middleware/authorization.user.js";
import { 
  get_profile, 
  update_profile, 
  change_password 
} from "../controller/profil.ctr.js";
import { profileSchema } from "../validator/profil.validator.js";
import { validate } from "../middleware/validator.middleware.js";

const profileRouter = Router();

profileRouter.get("/get_my_profil", authUser, get_profile as RequestHandler);
profileRouter.patch("/update_profil", validate(profileSchema.update), authUser, update_profile as RequestHandler);
profileRouter.post("/change_password", validate(profileSchema.changePassword), authUser, change_password as RequestHandler);

export default profileRouter;