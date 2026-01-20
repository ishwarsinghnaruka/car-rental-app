import apiClient from "../../../services/api/client";

export const searchService = {
  //Search Cars By Criteria
  searchCars: async (criteria) => {
    try {
      const response = await apiClient.post("/cars/search", {
        location: criteria.location,
        startDate: criteria.startDate,
        endDate: criteria.endDate,
      });

      return response.data;
    } catch (error) {
      console.error("Search Cars Failed:", error);
      throw error;
    }
  },
};
