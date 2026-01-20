// src/infrastructure/repositories/BookingRepository.ts
import { Pool } from "pg";
import { v4 as uuidv4 } from "uuid";
import {
  IBookingRepository,
  CreateBookingDTO,
} from "../repositories/IBookingRepository";
import { Booking, BookingStatus } from "../entities/Booking.entity";

export class BookingRepository implements IBookingRepository {
  constructor(private db: Pool) {}

  async create(data: CreateBookingDTO): Promise<Booking> {
    const id = uuidv4();

    const query = `
      INSERT INTO bookings (
        id, car_id, start_date, end_date, 
        total_price, status, pickup_location, dropoff_location
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;

    const result = await this.db.query(query, [
      id,
      data.carId,
      data.startDate,
      data.endDate,
      data.totalPrice,
      BookingStatus.CONFIRMED,
      data.pickupLocation,
      data.dropoffLocation,
    ]);

    return this.enrichBookingWithCarInfo(result.rows[0]);
  }

  async findAll(): Promise<Booking[]> {
    const query = `
      SELECT 
        b.*,
        c.name as car_name,
        c.image_url as car_image
      FROM bookings b
      JOIN cars c ON b.car_id = c.id
      WHERE b.status != 'cancelled'
      ORDER BY b.created_at DESC
    `;

    const result = await this.db.query(query);
    return result.rows.map((row) => Booking.create(row));
  }

  async findById(id: string): Promise<Booking | null> {
    const query = `
      SELECT 
        b.*,
        c.name as car_name,
        c.image_url as car_image
      FROM bookings b
      JOIN cars c ON b.car_id = c.id
      WHERE b.id = $1
    `;

    const result = await this.db.query(query, [id]);

    if (result.rows.length === 0) {
      return null;
    }

    return Booking.create(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const query = `
      UPDATE bookings 
      SET status = 'cancelled'
      WHERE id = $1 AND status != 'cancelled'
      RETURNING id
    `;

    const result = await this.db.query(query, [id]);
    return result.rowCount ? result.rowCount > 0 : false;
  }

  private async enrichBookingWithCarInfo(bookingRow: any): Promise<Booking> {
    const carQuery = `SELECT name, image_url FROM cars WHERE id = $1`;
    const carResult = await this.db.query(carQuery, [bookingRow.car_id]);

    return Booking.create({
      ...bookingRow,
      car_name: carResult.rows[0].name,
      car_image: carResult.rows[0].image_url,
    });
  }
}
