interface JwtPayload {
    id: number;
    email?: string;
    role?: string;
}
export declare const accessToken: (payload: JwtPayload) => string;
export declare const refreshToken: (payload: JwtPayload) => string;
export {};
//# sourceMappingURL=token.d.ts.map