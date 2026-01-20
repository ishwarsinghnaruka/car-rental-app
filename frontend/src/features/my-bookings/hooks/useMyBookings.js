import { useState, useEffect } from "react";
import { bookingService } from "../../booking/services/bookingService";

function useMyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await bookingService.getMyBookings();
      const bookingsData = response.data || response;

      // ✅ FIX: Add location field from pickupLocation
      const transformedBookings = bookingsData.map((booking) => ({
        ...booking,
        location: booking.pickupLocation || booking.location || "Unknown",
      }));

      setBookings(transformedBookings);
    } catch (err) {
      console.error("❌ Error:", err);
      setError(err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    try {
      await bookingService.cancel(bookingId);
      await fetchBookings();
    } catch (err) {
      console.error("Cancel failed:", err);
    }
  };

  // ✅ FIX: Case-insensitive status comparison
  const upcomingBookings = bookings.filter((b) => {
    const status = b.status?.toLowerCase();
    return status === "confirmed" && new Date(b.startDate) > new Date();
  });

  const pastBookings = bookings.filter((b) => {
    const status = b.status?.toLowerCase();
    return (
      status === "completed" ||
      status === "cancelled" ||
      (status === "confirmed" && new Date(b.endDate) < new Date())
    );
  });

  return {
    bookings,
    upcomingBookings,
    pastBookings,
    loading,
    error,
    cancelBooking,
    refresh: fetchBookings,
  };
}

export default useMyBookings;
