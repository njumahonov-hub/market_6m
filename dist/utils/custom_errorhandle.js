export class CustomErrorHandler extends Error {
    status;
    errors;
    constructor(status, message, errors = []) {
        super(message);
        this.status = status;
        this.errors = errors;
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
    static BadRequest(message, errors = []) {
        return new CustomErrorHandler(400, message, errors);
    }
    static Unauthorized(message = "Unauthorized") {
        return new CustomErrorHandler(401, message);
    }
    static Forbidden(message = "Forbidden") {
        return new CustomErrorHandler(403, message);
    }
    static NotFound(message = "Not found") {
        return new CustomErrorHandler(404, message);
    }
}
//# sourceMappingURL=custom_errorhandle.js.map