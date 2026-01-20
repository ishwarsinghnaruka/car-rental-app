import { useState } from "react";
import { bookingService } from "../services/bookingService";

function useBooking() {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const confirmBooking = async (bookingData) => {
    setProcessing(true);
    setError(null);
    console.log("useBooking", bookingData);

    try {
      const result = await bookingService.create(bookingData);
      return result.data;
    } catch (err) {
      setError(err);

      // For now, simulate successful booking (until backend ready)
      console.log("API failed, simulating successful booking");

      // ✅ FIX: Return complete booking with ALL data
      return {
        id: "BOOK-" + Date.now(),
        ...bookingData, // This includes customer info now
        status: "CONFIRMED",
        createdAt: new Date().toISOString(),
        // Add missing fields for display
        carName: bookingData.carName || "Unknown Car",
        carType: bookingData.carType || "Unknown",
        carImage: bookingData.carImage || "",
      };
    } finally {
      setProcessing(false);
    }
  };

  return {
    confirmBooking,
    processing,
    error,
  };
}

export default useBooking;
