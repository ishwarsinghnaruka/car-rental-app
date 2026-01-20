import { ICarRepository } from "../repositories/ICarRepository";
import { Car } from "../entities/Car.entity";

export interface SearchCarsInput {
  location: string;
  startDate: string;
  endDate: string;
}

export class SearchCarsUseCase {
  constructor(private carRepository: ICarRepository) {}

  async execute(input: SearchCarsInput): Promise<Car[]> {
    // Validate dates
    const startDate = new Date(input.startDate);
    const endDate = new Date(input.endDate);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error("Invalid date format");
    }

    if (startDate >= endDate) {
      throw new Error("End date must be after start date");
    }

    if (startDate < new Date()) {
      throw new Error("Start date cannot be in the past");
    }

    if (!input.location || input.location.trim() === "") {
      throw new Error("Location is required");
    }

    const cars = await this.carRepository.searchCars({
      location: input.location,
      startDate,
      endDate,
    });

    return cars;
  }
}
