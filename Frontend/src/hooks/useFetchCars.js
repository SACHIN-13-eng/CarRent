import { useState, useEffect } from "react";

export default function useFetchCars() {
  const [cars, setCars] = useState([]);
  
  const fetchCarsDetails = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/cars_list");
      if (!response.ok) throw new Error("Network response was not ok");
      const jsonData = await response.json();

      if (jsonData.length > 0) {
        setCars(jsonData);
      } else {
        setCars([]);
      }
    } catch (err) {
      console.error("Error fetching car details:", err);
    } finally {
    }
  };

  useEffect(() => {
    fetchCarsDetails();
  }, []);

  return { cars, refetch: fetchCarsDetails };
}
