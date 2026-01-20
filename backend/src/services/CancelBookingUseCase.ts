import { IBookingRepository } from "../repositories/IBookingRepository";

export class CancelBookingUseCase {
  constructor(private bookingRepository: IBookingRepository) {}

  async execute(bookingId: string): Promise<boolean> {
    if (!bookingId || bookingId.trim() === "") {
      throw new Error("Booking ID is required");
    }

    const booking = await this.bookingRepository.findById(bookingId);

    if (!booking) {
      throw new Error("Booking not found");
    }

    const success = await this.bookingRepository.delete(bookingId);

    if (!success) {
      throw new Error("Failed to cancel booking");
    }

    return true;
  }
}
