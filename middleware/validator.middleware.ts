import  type{ Request, Response, NextFunction } from "express";
import { type Schema } from "joi";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";

export const validate = (schema: Schema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message.replace(/"/g, ""))
        .join(", ");
      
      return next(CustomErrorHandler.BadRequest(errorMessage));
    }

    next();
  };
};