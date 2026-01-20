import { Car } from "../entities/Car.entity";

export interface SearchCriteria {
  location: string;
  startDate: Date;
  endDate: Date;
}

export interface ICarRepository {
  findById(id: string): Promise<Car | null>;
  searchCars(criteria: SearchCriteria): Promise<Car[]>;
}
