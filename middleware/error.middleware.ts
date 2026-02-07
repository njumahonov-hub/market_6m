import { type NextFunction, type Request, type Response } from "express";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  
  if (err instanceof CustomErrorHandler) {
    return res.status(err.status).json({
      success: false,
      message: err.message,
      errors: err.errors,
    });
  }


  if (err.name === "SequelizeValidationError") {
    const sequelizeError = err as any;

    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: sequelizeError.errors.map((e: any) => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  return res.status(500).json({
    success: false,
    message: err.message || "Internal server error",
  });
};


