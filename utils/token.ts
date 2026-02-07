import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import { CustomErrorHandler } from "./custom_errorhandle.js";

interface JwtPayload {
  id: number;
  email?: string;
  role?: string;
}

const ACCESS_TOKEN_EXPIRES = "15m";
const REFRESH_TOKEN_EXPIRES = "15d";

export const accessToken = (payload: JwtPayload): string => {
  try {
    if (!process.env.SECRET_KEY) {
      throw new Error("SECRET_KEY is not defined");
    }

    const options: SignOptions = {
      expiresIn: ACCESS_TOKEN_EXPIRES,
    };

    return jwt.sign(payload, process.env.SECRET_KEY, options);
  } catch (error: any) {
    throw CustomErrorHandler.BadRequest(error.message);
  }
};

export const refreshToken = (payload: JwtPayload): string => {
  try {
    if (!process.env.REFSECRET_KEY) {
      throw new Error("REFSECRET_KEY is not defined");
    }

    const options: SignOptions = {
      expiresIn: REFRESH_TOKEN_EXPIRES,
    };

    return jwt.sign(payload, process.env.REFSECRET_KEY, options);
  } catch (error: any) {
    throw CustomErrorHandler.BadRequest(error.message);
  }
};
