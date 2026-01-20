import { Request, Response } from "express";
import { SearchCarsUseCase } from "../services/SearchCarsUseCase";
import { GetCarByIdUseCase } from "../services/GetCarByIdUseCase";
import { ApiResponse } from "../utils/ApiResponse";
import { asyncHandler } from "../utils/AsyncHandler";

export class CarController {
  constructor(
    private searchCarsUseCase: SearchCarsUseCase,
    private getCarByIdUseCase: GetCarByIdUseCase,
  ) {}

  searchCars = asyncHandler(async (req: Request, res: Response) => {
    const { location, startDate, endDate } = req.body;

    const cars = await this.searchCarsUseCase.execute({
      location,
      startDate,
      endDate,
    });

    res.json(ApiResponse.success(cars, `Found ${cars.length} cars`));
  });

  getCarById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const car = await this.getCarByIdUseCase.execute(id);

    res.json(ApiResponse.success(car));
  });
}
