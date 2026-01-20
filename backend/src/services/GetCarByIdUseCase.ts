import { ICarRepository } from "../repositories/ICarRepository";
import { Car } from "../entities/Car.entity";

export class GetCarByIdUseCase {
  constructor(private carRepository: ICarRepository) {}

  async execute(carId: string): Promise<Car> {
    if (!carId || carId.trim() === "") {
      throw new Error("Car ID is required");
    }

    const car = await this.carRepository.findById(carId);

    if (!car) {
      throw new Error("Car not found");
    }

    return car;
  }
}
