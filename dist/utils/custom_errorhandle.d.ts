export declare class CustomErrorHandler extends Error {
    status: number;
    errors: unknown[];
    constructor(status: number, message: string, errors?: unknown[]);
    static BadRequest(message: string, errors?: unknown[]): CustomErrorHandler;
    static Unauthorized(message?: string): CustomErrorHandler;
    static Forbidden(message?: string): CustomErrorHandler;
    static NotFound(message?: string): CustomErrorHandler;
}
//# sourceMappingURL=custom_errorhandle.d.ts.map