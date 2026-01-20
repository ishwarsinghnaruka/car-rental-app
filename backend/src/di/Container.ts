import { Pool } from "pg";
import { DatabaseConfig } from "../database/DatabaseConfig";
import { CarRepository } from "../repositories/CarRepository";
import { BookingRepository } from "../repositories/BookingRepository";
import { SearchCarsUseCase } from "../services/SearchCarsUseCase";
import { GetCarByIdUseCase } from "../services/GetCarByIdUseCase";
import { CreateBookingUseCase } from "../services/CreateBookingUseCase";
import { GetMyBookingsUseCase } from "../services/GetMyBookingsUseCase";
import { CancelBookingUseCase } from "../services/CancelBookingUseCase";
import { CarController } from "../controllers/CarController";
import { BookingController } from "../controllers/BookingController";
import { CarRoutes } from "../routes/car.routes";
import { BookingRoutes } from "../routes/booking.routes";
import { Routes } from "../routes";

export class Container {
  private static instance: Container;
  private db!: Pool;

  // Repositories
  private carRepository!: CarRepository;
  private bookingRepository!: BookingRepository;

  // Use Cases
  private searchCarsUseCase!: SearchCarsUseCase;
  private getCarByIdUseCase!: GetCarByIdUseCase;
  private createBookingUseCase!: CreateBookingUseCase;
  private getMyBookingsUseCase!: GetMyBookingsUseCase;
  private cancelBookingUseCase!: CancelBookingUseCase;

  // Controllers
  private carController!: CarController;
  private bookingController!: BookingController;

  // Routes
  private carRoutes!: CarRoutes;
  private bookingRoutes!: BookingRoutes;
  private routes!: Routes;

  private constructor() {
    this.db = DatabaseConfig.getInstance();
    this.initializeRepositories();
    this.initializeUseCases();
    this.initializeControllers();
    this.initializeRoutes();
  }

  static getInstance(): Container {
    if (!Container.instance) {
      Container.instance = new Container();
    }
    return Container.instance;
  }

  private initializeRepositories(): void {
    this.carRepository = new CarRepository(this.db);
    this.bookingRepository = new BookingRepository(this.db);
  }

  private initializeUseCases(): void {
    this.searchCarsUseCase = new SearchCarsUseCase(this.carRepository);
    this.getCarByIdUseCase = new GetCarByIdUseCase(this.carRepository);
    this.createBookingUseCase = new CreateBookingUseCase(
      this.bookingRepository,
      this.carRepository,
    );
    this.getMyBookingsUseCase = new GetMyBookingsUseCase(
      this.bookingRepository,
    );
    this.cancelBookingUseCase = new CancelBookingUseCase(
      this.bookingRepository,
    );
  }

  private initializeControllers(): void {
    this.carController = new CarController(
      this.searchCarsUseCase,
      this.getCarByIdUseCase,
    );
    this.bookingController = new BookingController(
      this.createBookingUseCase,
      this.getMyBookingsUseCase,
      this.cancelBookingUseCase,
    );
  }

  private initializeRoutes(): void {
    this.carRoutes = new CarRoutes(this.carController);
    this.bookingRoutes = new BookingRoutes(this.bookingController);
    this.routes = new Routes(this.carRoutes, this.bookingRoutes);
  }

  getRoutes(): Routes {
    return this.routes;
  }
}
