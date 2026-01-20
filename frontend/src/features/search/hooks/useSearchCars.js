import { useEffect, useState } from "react";
import { searchService } from "../services/searchService";

function useSearchCars(criteria) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    //Don't fetch if criteria is incomplete
    if (!criteria.location || !criteria.startDate || !criteria.endDate) {
      return;
    }

    let cancelled = false;
    const fetchCars = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await searchService.searchCars(criteria);
        if (!cancelled) {
          setCars(result.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
          //for now set dummy data
          setCars(getDummyCars());
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };
    fetchCars();

    //cleanup --prevent state update if component unmounts
    return () => {
      cancelled = true;
    };
  }, [criteria.location, criteria.startDate, criteria.endDate]);
  return { cars, loading, error };
}

// Temporary dummy data (until backend is ready)
function getDummyCars() {
  return [
    {
      id: "1",
      name: "Toyota Fortuner 2023",
      brand: "Toyota",
      type: "SUV",
      pricePerDay: 3500,
      rating: 4.7,
      reviewCount: 243,
      thumbnail:
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400",
      transmission: "Automatic",
      fuelType: "Diesel",
      seats: 7,
    },
    {
      id: "2",
      name: "Honda City 2024",
      brand: "Honda",
      type: "Sedan",
      pricePerDay: 1800,
      rating: 4.5,
      reviewCount: 189,
      thumbnail:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400",
      transmission: "Manual",
      fuelType: "Petrol",
      seats: 5,
    },
    {
      id: "3",
      name: "Maruti Swift 2023",
      brand: "Maruti",
      type: "Hatchback",
      pricePerDay: 1200,
      rating: 4.3,
      reviewCount: 312,
      thumbnail:
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400",
      transmission: "Manual",
      fuelType: "Petrol",
      seats: 5,
    },
    {
      id: "4",
      name: "Hyundai Creta 2024",
      brand: "Hyundai",
      type: "SUV",
      pricePerDay: 2500,
      rating: 4.6,
      reviewCount: 198,
      thumbnail:
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
      transmission: "Automatic",
      fuelType: "Petrol",
      seats: 5,
    },
  ];
}

export default useSearchCars;
