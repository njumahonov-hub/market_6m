import type { NextFunction, Request, Response } from "express";
import type { MulterRequest } from "../utils/multerRequest.js";
export declare const get_all_category: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const add_category: (req: MulterRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const get_one_category: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const update_category: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const delete_category: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=category.ctrl.d.ts.map