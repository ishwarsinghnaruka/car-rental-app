import { useState, useEffect } from "react";
import { carService } from "../services/carService";

function useCarDetails(carId) {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!carId) return;

    let cancelled = false;

    const fetchCar = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await carService.getById(carId);

        if (!cancelled) {
          setCar(result.data);
        }
      } catch (err) {
        if (!cancelled) {
          // Backend not available - use dummy data
          console.log("API failed, using dummy data for car:", carId);
          const dummyCar = getDummyCarDetails(carId);

          if (dummyCar) {
            setCar(dummyCar);
            setError(null); // Clear error since we have dummy data
          } else {
            setError(err); // Only set error if dummy data also not found
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchCar();

    return () => {
      cancelled = true;
    };
  }, [carId]);

  return { car, loading, error };
}

// Dummy car details (until backend ready)
// At the bottom of useCarDetails.js - replace getDummyCarDetails completely
// Dummy car details (until backend ready)
function getDummyCarDetails(id) {
  const carsArray = [
    {
      id: "1",
      name: "Toyota Fortuner 2023",
      brand: "Toyota",
      type: "SUV",
      pricePerDay: 3500,
      rating: 4.7,
      reviewCount: 243,
      images: [
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800",
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
      ],
      transmission: "Automatic",
      fuelType: "Diesel",
      seats: 7,
      luggage: 3,
      features: [
        "Air Conditioning",
        "GPS Navigation",
        "Bluetooth",
        "Parking Sensors",
        "Backup Camera",
        "Cruise Control",
        "Leather Seats",
        "Sunroof",
      ],
      description:
        "The Toyota Fortuner is a perfect blend of power and luxury. Ideal for family trips and long journeys with spacious interiors and advanced safety features.",
    },
    {
      id: "2",
      name: "Honda City 2024",
      brand: "Honda",
      type: "Sedan",
      pricePerDay: 1800,
      rating: 4.5,
      reviewCount: 189,
      images: [
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800",
      ],
      transmission: "Manual",
      fuelType: "Petrol",
      seats: 5,
      luggage: 2,
      features: [
        "Air Conditioning",
        "Music System",
        "Power Windows",
        "Central Locking",
        "Airbags",
      ],
      description:
        "Honda City offers comfort and efficiency for city driving. Perfect for business trips and daily commutes.",
    },
    {
      id: "3",
      name: "Maruti Swift 2023",
      brand: "Maruti",
      type: "Hatchback",
      pricePerDay: 1200,
      rating: 4.3,
      reviewCount: 312,
      images: [
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800",
        "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
      ],
      transmission: "Manual",
      fuelType: "Petrol",
      seats: 5,
      luggage: 2,
      features: [
        "Air Conditioning",
        "Music System",
        "Power Steering",
        "Central Locking",
      ],
      description:
        "Compact and fuel-efficient, perfect for city navigation and short trips.",
    },
    {
      id: "4",
      name: "Hyundai Creta 2024",
      brand: "Hyundai",
      type: "SUV",
      pricePerDay: 2500,
      rating: 4.6,
      reviewCount: 198,
      images: [
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
        "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800",
      ],
      transmission: "Automatic",
      fuelType: "Petrol",
      seats: 5,
      luggage: 3,
      features: [
        "Air Conditioning",
        "GPS Navigation",
        "Bluetooth",
        "Parking Sensors",
        "Sunroof",
        "Cruise Control",
      ],
      description:
        "Stylish SUV with modern features and comfortable ride quality.",
    },
  ];

  // Find car by id (string comparison)
  const car = carsArray.find((c) => c.id === id);

  console.log("Looking for car ID:", id, typeof id);
  console.log("Found car:", car ? car.name : "NOT FOUND");

  return car || null;
}

export default useCarDetails;
