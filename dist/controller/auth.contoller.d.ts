import { type Request, type Response, type NextFunction } from "express";
interface RegisterRequestBody {
    username: string;
    email: string;
    password: string;
    adminKey?: string;
}
export declare const register: (req: Request<{}, {}, RegisterRequestBody>, res: Response, next: NextFunction) => Promise<void>;
interface VerifyOtpRequestBody {
    email: string;
    otp: string;
}
export declare const verifyOtp: (req: Request<{}, {}, VerifyOtpRequestBody>, res: Response, next: NextFunction) => Promise<void>;
interface LoginRequestBody {
    email: string;
    password: string;
}
export declare const login: (req: Request<{}, {}, LoginRequestBody>, res: Response, next: NextFunction) => Promise<void>;
export declare const logout: (req: Request, res: Response, next: NextFunction) => Promise<void>;
interface ResendOtpRequestBody {
    email: string;
}
export declare const resendOtp: (req: Request<{}, {}, ResendOtpRequestBody>, res: Response, next: NextFunction) => Promise<void>;
interface ForgotPasswordRequestBody {
    email: string;
    otp: string;
    new_password: string;
}
export declare const forgotPassword: (req: Request<{}, {}, ForgotPasswordRequestBody>, res: Response, next: NextFunction) => Promise<void>;
export {};
//# sourceMappingURL=auth.contoller.d.ts.map