import { Router } from "express";
import { CarRoutes } from "./car.routes";
import { BookingRoutes } from "./booking.routes";

export class Routes {
  private router: Router;

  constructor(
    private carRoutes: CarRoutes,
    private bookingRoutes: BookingRoutes,
  ) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.use("/cars", this.carRoutes.getRouter());
    this.router.use("/bookings", this.bookingRoutes.getRouter());
  }

  getRouter(): Router {
    return this.router;
  }
}
