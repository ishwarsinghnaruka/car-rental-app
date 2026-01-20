import apiClient from "../../../services/api/client";

export const carService = {
  // Get car by ID
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/cars/${id}`);
      return response.data;
    } catch (error) {
      console.error("Get car failed:", error);
      throw error;
    }
  },
};
