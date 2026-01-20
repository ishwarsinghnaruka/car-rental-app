export function transformBooking(backendBooking) {
  // Handle case where car is a nested object or just an ID
  const car = backendBooking.car || {};

  return {
    id: backendBooking.id,
    carId: backendBooking.carId,

    // Car details - handle both nested object and separate fields
    carName: car.name || backendBooking.carName || "Unknown Car",
    carType: car.type || backendBooking.carType || "Car",
    carImage:
      car.thumbnail ||
      car.images?.[0] ||
      backendBooking.carImage ||
      "https://via.placeholder.com/120x90?text=Car",

    // Booking details
    startDate: backendBooking.startDate,
    endDate: backendBooking.endDate,
    location:
      backendBooking.pickupLocation || backendBooking.location || "Unknown",
    totalPrice: backendBooking.totalPrice,
    status: backendBooking.status,
    createdAt: backendBooking.createdAt,

    // Customer details (if available)
    customerName: backendBooking.customerName,
    customerEmail: backendBooking.customerEmail,
  };
}

export function transformBookings(backendBookings) {
  return backendBookings.map(transformBooking);
}
