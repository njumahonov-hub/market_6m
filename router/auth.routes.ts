
import {Router, type RequestHandler} from "express"
import { forgotPassword, login, logout, register, resendOtp, verifyOtp } from "../controller/auth.contoller.js"



// const authRouter: Router = Router()


// authRouter.post("/register",  register  as RequestHandler)
// authRouter.post("/verify", verifyOtp  as RequestHandler)
// authRouter.post("/login", login  as RequestHandler)
// authRouter.get("/logout", logout  as RequestHandler)
// authRouter.post("/resendotp", resendOtp  as RequestHandler)
// authRouter.post("/forgotpassword", forgotPassword  as RequestHandler)

// export default authRouter

// import { Router, type RequestHandler } from "express";
// import { 
//   register, 
//   verifyOtp, 
//   login, 
//   logout, 
//   resendOtp, 
//   forgotPassword 
// } from "../controller/auth.ctr.js";
import { validate } from "../middleware/validator.middleware.js"; 
import { authSchema } from "../validator/auth.validator.js"; 

const authRouter: Router = Router();

authRouter.post("/register", validate(authSchema.register), register as RequestHandler);
authRouter.post("/verify", validate(authSchema.verifyOtp),  verifyOtp as RequestHandler);
authRouter.post("/login", validate(authSchema.login), login as RequestHandler);
authRouter.get("/logout", logout as RequestHandler);
authRouter.post( "/resendotp",  validate(authSchema.login.extract(['email'])), resendOtp as RequestHandler);
authRouter.post("/forgotpassword", validate(authSchema.login.extract(['email'])), forgotPassword as RequestHandler);

export default authRouter;