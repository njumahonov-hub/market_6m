import { Model } from "sequelize";
export declare class Auth extends Model {
    id?: number;
    username?: string;
    email?: string;
    password?: string;
    role?: string;
    otp: string;
    isVerified?: boolean;
    otpTime: number;
    first_name?: string;
    last_name?: string;
    phone_number?: string;
}
//# sourceMappingURL=auth.model.d.ts.map