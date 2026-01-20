import { IBookingRepository } from "../repositories/IBookingRepository";
import { Booking } from "../entities/Booking.entity";

export class GetMyBookingsUseCase {
  constructor(private bookingRepository: IBookingRepository) {}

  async execute(): Promise<Booking[]> {
    const bookings = await this.bookingRepository.findAll();
    return bookings;
  }
}
