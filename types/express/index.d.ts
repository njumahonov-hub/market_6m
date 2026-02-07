import { JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload | string;
    }
  }
}

export {};

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}