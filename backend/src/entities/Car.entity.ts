export class Car {
  constructor(
    public id: string,
    public name: string,
    public brand: string,
    public model: string,
    public year: number,
    public category: string,
    public pricePerDay: number,
    public seats: number,
    public transmission: string,
    public fuelType: string,
    public imageUrl: string,
    public location: string,
    public features: string[],
    public available: boolean,
    public rating: number,
    public totalRatings: number,
  ) {}

  static create(data: any): Car {
    return new Car(
      data.id,
      data.name,
      data.brand,
      data.model,
      data.year,
      data.category,
      data.price_per_day,
      data.seats,
      data.transmission,
      data.fuel_type,
      data.image_url,
      data.location,
      data.features || [],
      data.available,
      data.rating || 0,
      data.total_ratings || 0,
    );
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      brand: this.brand,
      model: this.model,
      year: this.year,
      category: this.category,
      pricePerDay: this.pricePerDay,
      seats: this.seats,
      transmission: this.transmission,
      fuelType: this.fuelType,
      imageUrl: this.imageUrl,
      location: this.location,
      features: this.features,
      available: this.available,
      rating: this.rating,
      totalRatings: this.totalRatings,
    };
  }
}
