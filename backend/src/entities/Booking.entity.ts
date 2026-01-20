export enum BookingStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
}

export class Booking {
  constructor(
    public id: string,
    public carId: string,
    public carName: string,
    public carImage: string,
    public startDate: Date,
    public endDate: Date,
    public totalPrice: number,
    public status: BookingStatus,
    public pickupLocation: string,
    public dropoffLocation: string,
    public createdAt: Date,
  ) {}

  static create(data: any): Booking {
    return new Booking(
      data.id,
      data.car_id,
      data.car_name,
      data.car_image,
      new Date(data.start_date),
      new Date(data.end_date),
      parseFloat(data.total_price),
      data.status as BookingStatus,
      data.pickup_location,
      data.dropoff_location,
      new Date(data.created_at),
    );
  }

  toJSON() {
    return {
      id: this.id,
      carId: this.carId,
      carName: this.carName,
      carImage: this.carImage,
      startDate: this.startDate.toISOString(),
      endDate: this.endDate.toISOString(),
      totalPrice: this.totalPrice,
      status: this.status,
      pickupLocation: this.pickupLocation,
      dropoffLocation: this.dropoffLocation,
      createdAt: this.createdAt.toISOString(),
    };
  }
}
