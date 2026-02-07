import { Router } from "express";
import { forgotPassword, login, logout, register, resendOtp, verifyOtp } from "../controller/auth.contoller.js";
const authRouter = Router();
authRouter.post("/register", register);
authRouter.post("/verify", verifyOtp);
authRouter.post("/login", login);
authRouter.get("/logout", logout);
authRouter.post("/resendotp", resendOtp);
authRouter.post("/forgotpassword", forgotPassword);
export default authRouter;
//# sourceMappingURL=auth.routes.js.map