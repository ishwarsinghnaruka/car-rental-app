export class ApiResponse<T = any> {
  constructor(
    public success: boolean,
    public data?: T,
    public message?: string,
    public error?: string,
  ) {}

  static success<T>(data: T, message?: string): ApiResponse<T> {
    return new ApiResponse(true, data, message);
  }

  static error(error: string, message?: string): ApiResponse {
    return new ApiResponse(false, undefined, message, error);
  }

  toJSON() {
    return {
      success: this.success,
      data: this.data,
      message: this.message,
      error: this.error,
    };
  }
}
