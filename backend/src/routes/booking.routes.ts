// src/presentation/routes/booking.routes.ts
import { Router } from "express";
import { BookingController } from "../controllers/BookingController";

export class BookingRoutes {
  private router: Router;

  constructor(private bookingController: BookingController) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // POST /api/bookings - Create booking
    this.router.post("/", this.bookingController.createBooking);

    // GET /api/bookings/me - Get my bookings
    this.router.get("/me", this.bookingController.getMyBookings);

    // DELETE /api/bookings/:id - Cancel booking
    this.router.delete("/:id", this.bookingController.cancelBooking);
  }

  getRouter(): Router {
    return this.router;
  }
}
