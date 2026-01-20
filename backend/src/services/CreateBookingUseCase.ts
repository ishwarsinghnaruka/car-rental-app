import { IBookingRepository } from "../repositories/IBookingRepository";
import { ICarRepository } from "../repositories/ICarRepository";
import { Booking } from "../entities/Booking.entity";

export interface CreateBookingInput {
  carId: string;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
}

export class CreateBookingUseCase {
  constructor(
    private bookingRepository: IBookingRepository,
    private carRepository: ICarRepository,
  ) {}

  async execute(input: CreateBookingInput): Promise<Booking> {
    // Validate input
    if (!input.carId) throw new Error("Car ID is required");
    if (!input.startDate) throw new Error("Start date is required");
    if (!input.endDate) throw new Error("End date is required");
    if (!input.pickupLocation) throw new Error("Pickup location is required");
    if (!input.dropoffLocation) throw new Error("Dropoff location is required");

    // Validate dates
    const startDate = new Date(input.startDate);
    const endDate = new Date(input.endDate);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error("Invalid date format");
    }

    if (startDate >= endDate) {
      throw new Error("End date must be after start date");
    }

    // Verify car exists
    const car = await this.carRepository.findById(input.carId);
    if (!car) {
      throw new Error("Car not found");
    }

    if (!car.available) {
      throw new Error("Car is not available");
    }

    // Calculate total price
    const days = Math.ceil(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
    );
    const totalPrice = days * car.pricePerDay;

    // Create booking
    const booking = await this.bookingRepository.create({
      carId: input.carId,
      startDate,
      endDate,
      totalPrice,
      pickupLocation: input.pickupLocation,
      dropoffLocation: input.dropoffLocation,
    });

    return booking;
  }
}
