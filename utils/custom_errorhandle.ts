export class CustomErrorHandler extends Error {
  public status: number;
  public errors: unknown[];
  public isCustom: boolean = true;

  constructor(status: number, message: string, errors: unknown[] = []) {
    super(message);

    this.status = status;
    this.errors = errors;
    this.name = this.constructor.name;
    this.isCustom = true;

    Error.captureStackTrace(this, this.constructor);
  }

  static BadRequest(
    message: string,
    errors: unknown[] = []
  ): CustomErrorHandler {
    return new CustomErrorHandler(400, message, errors);
  }

  static Unauthorized(message = "Unauthorized"): CustomErrorHandler {
    return new CustomErrorHandler(401, message);
  }

  static Forbidden(message = "Forbidden"): CustomErrorHandler {
    return new CustomErrorHandler(403, message);
  }

  static NotFound(message = "Not found"): CustomErrorHandler {
    return new CustomErrorHandler(404, message);
  }
}
