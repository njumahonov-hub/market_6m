import type { Request, Response, NextFunction } from "express";
import jwt, {type JwtPayload } from "jsonwebtoken";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";

interface UserPayload extends JwtPayload {
  id: number;
  role: string;
  email?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

export interface CustomRequest extends Request {
  user?: UserPayload;
}

const authUser = (req: CustomRequest, res: Response, next: NextFunction) => {
  try {
    const accesstoken = req.cookies?.access_token;

    if (!accesstoken) {
      return next(CustomErrorHandler.Unauthorized("Access token not found!"));
    }

    const secret = process.env.SECRET_KEY;
    if (!secret) {
      throw new Error("SECRET_KEY is not defined in environment variables");
    }

    const decoded = jwt.verify(accesstoken, secret) as UserPayload;
    
    (req as any).user = decoded;

    next();
  } catch (error: any) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(CustomErrorHandler.Unauthorized("Invalid or expired token!"));
    }
    next(error);
  }
};

export default authUser;