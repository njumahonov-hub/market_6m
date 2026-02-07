
import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";


interface UserPayload extends JwtPayload {
  role: string;
}


const adminAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const accesstoken = req.cookies?.access_token;

    if (!accesstoken) {
      return next(CustomErrorHandler.Unauthorized("Access token not found!"));
    }

    const secret = process.env.SECRET_KEY;
    if (!secret) {
      return next(new Error("Server configuration error: SECRET_KEY is missing"));
    }

    const decoded = jwt.verify(accesstoken, secret) as UserPayload;

    if (!decoded || !decoded.role || decoded.role !== "admin") {
      return next(CustomErrorHandler.Forbidden("you are not admin!"));
    }

    (req as any).user = decoded;

    next();
  } catch (error: any) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(CustomErrorHandler.Unauthorized("Token yaroqsiz yoki muddati o'tgan!"));
    }
    next(error);
  }
};

export default adminAuth;