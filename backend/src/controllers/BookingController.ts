// src/presentation/controllers/BookingController.ts
import { Request, Response } from "express";
import { CreateBookingUseCase } from "../services/CreateBookingUseCase";
import { GetMyBookingsUseCase } from "../services/GetMyBookingsUseCase";
import { CancelBookingUseCase } from "../services/CancelBookingUseCase";
import { ApiResponse } from "../utils/ApiResponse";
import { asyncHandler } from "../utils/AsyncHandler";

export class BookingController {
  constructor(
    private createBookingUseCase: CreateBookingUseCase,
    private getMyBookingsUseCase: GetMyBookingsUseCase,
    private cancelBookingUseCase: CancelBookingUseCase,
  ) {}

  createBooking = asyncHandler(async (req: Request, res: Response) => {
    const { carId, startDate, endDate, pickupLocation, dropoffLocation } =
      req.body;

    const booking = await this.createBookingUseCase.execute({
      carId,
      startDate,
      endDate,
      pickupLocation,
      dropoffLocation,
    });

    res
      .status(201)
      .json(ApiResponse.success(booking, "Booking created successfully"));
  });

  getMyBookings = asyncHandler(async (req: Request, res: Response) => {
    const bookings = await this.getMyBookingsUseCase.execute();

    res.json(ApiResponse.success(bookings));
  });

  cancelBooking = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    await this.cancelBookingUseCase.execute(id);

    res.json(ApiResponse.success(null, "Booking cancelled successfully"));
  });
}
