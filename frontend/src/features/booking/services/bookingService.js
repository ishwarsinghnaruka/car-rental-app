import apiClient from "../../../services/api/client";

export const bookingService = {
  // Create a new booking

  create: async (bookingData) => {
    try {
      console.log("booking service", bookingData);
      const response = await apiClient.post("/bookings", bookingData);
      return response.data;
    } catch (error) {
      console.error("Create booking failed:", error);
      throw error;
    }
  },

  // Get all bookings for current user
  getMyBookings: async () => {
    try {
      const response = await apiClient.get("/bookings/me");
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.error("Get bookings failed:", error);
      throw error;
    }
  },

  // Cancel a booking
  cancel: async (bookingId) => {
    try {
      const response = await apiClient.delete(`/bookings/${bookingId}`);
      return response.data;
    } catch (error) {
      console.error("Cancel booking failed:", error);
      throw error;
    }
  },
};
