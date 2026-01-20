import { Booking } from "../entities/Booking.entity";

export interface CreateBookingDTO {
  carId: string;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  pickupLocation: string;
  dropoffLocation: string;
}

export interface IBookingRepository {
  create(data: CreateBookingDTO): Promise<Booking>;
  findAll(): Promise<Booking[]>;
  findById(id: string): Promise<Booking | null>;
  delete(id: string): Promise<boolean>;
}
