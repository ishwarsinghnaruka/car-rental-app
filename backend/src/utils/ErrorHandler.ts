import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "./ApiResponse";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ErrorHandler {
  static handle(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    console.error("❌ Error:", error);

    if (error instanceof AppError) {
      res.status(error.statusCode).json(ApiResponse.error(error.message));
      return;
    }

    // Default error
    res
      .status(500)
      .json(ApiResponse.error("Internal server error", error.message));
  }
}
