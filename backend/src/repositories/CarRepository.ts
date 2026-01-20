import { Pool } from "pg";
import { ICarRepository, SearchCriteria } from "../repositories/ICarRepository";
import { Car } from "../entities/Car.entity";

export class CarRepository implements ICarRepository {
  constructor(private db: Pool) {}

  async findById(id: string): Promise<Car | null> {
    const query = `
      SELECT * FROM cars WHERE id = $1
    `;

    const result = await this.db.query(query, [id]);

    if (result.rows.length === 0) {
      return null;
    }

    return Car.create(result.rows[0]);
  }

  async searchCars(criteria: SearchCriteria): Promise<Car[]> {
    const query = `
      SELECT c.* 
      FROM cars c
      WHERE c.location ILIKE $1
        AND c.available = true
        AND c.id NOT IN (
          SELECT car_id 
          FROM bookings 
          WHERE status != 'cancelled'
            AND (
              (start_date <= $2 AND end_date >= $2)
              OR (start_date <= $3 AND end_date >= $3)
              OR (start_date >= $2 AND end_date <= $3)
            )
        )
      ORDER BY c.rating DESC, c.price_per_day ASC
    `;

    const result = await this.db.query(query, [
      `%${criteria.location}%`,
      criteria.startDate,
      criteria.endDate,
    ]);

    return result.rows.map((row) => Car.create(row));
  }
}
