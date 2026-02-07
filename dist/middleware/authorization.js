import jwt, {} from "jsonwebtoken";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
const adminAuth = (req, res, next) => {
    try {
        const accesstoken = req.cookies?.access_token;
        if (!accesstoken) {
            throw CustomErrorHandler.Unauthorized("Access token not found!");
        }
        let decoded;
        try {
            decoded = jwt.verify(accesstoken, process.env.SECRET_KEY);
        }
        catch (err) {
            throw CustomErrorHandler.Unauthorized("Invalid or expired token!");
        }
        req.user = decoded;
        const allowedRoles = ["admin"];
        if (!allowedRoles.includes(decoded.role)) {
            throw CustomErrorHandler.Forbidden("You are not admin");
        }
        next();
    }
    catch (error) {
        next(error);
    }
};
export default adminAuth;
//# sourceMappingURL=authorization.js.map