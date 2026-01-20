import { Router } from "express";
import { CarController } from "../controllers/CarController";

export class CarRoutes {
  private router: Router;

  constructor(private carController: CarController) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // POST /api/cars/search - Search cars
    this.router.post("/search", this.carController.searchCars);

    // GET /api/cars/:id - Get car by ID
    this.router.get("/:id", this.carController.getCarById);
  }

  getRouter(): Router {
    return this.router;
  }
}
