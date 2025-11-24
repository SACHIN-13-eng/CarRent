import React, { useEffect, useState } from "react";
import Cars from "../component/cars.jsx";
import Logos from "../component/Logo.jsx";
import useFetchCars from "../hooks/useFetchCars.js";



export default function Vehicles() {
  const { cars } = useFetchCars();
  const [carTypes, setCarTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  

  // Fetch car types
  useEffect(() => {
    const fetchCarTypes = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/car_types_list/");
        const data = await res.json();
        setCarTypes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching car types:", error);
      }
    };
    fetchCarTypes();
  }, []);

  // Filter cars based on selected type
  const filteredCars =
    selectedType === "All"
      ? cars
      : cars.filter(
          (car) =>
            car.car_type?.car_name === selectedType || car.car_type === selectedType
        );

  return (
    <>
      <div className="mt-30 text-center">
        <h1 className="text-5xl font-bold">Select a vehicle group</h1>

        <div className="flex flex-wrap gap-5 justify-center m-5">
          {/* All Vehicles Button */}
          <button
            onClick={() => setSelectedType("All")}
            className={`w-36 p-3 font-bold rounded-2xl ${
              selectedType === "All"
                ? "bg-blue-600 text-white"
                : "bg-[#fafafa]"
            }`}
          >
            All Vehicles
          </button>

          {/* Dynamic Buttons */}
          {carTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.car_name)}
              className={`w-36 p-3 font-bold rounded-2xl ${
                selectedType === type.car_name
                  ? "bg-blue-600 text-white"
                  : "bg-[#fafafa]"
              }`}
            >
              {type.car_name}
            </button>
          ))}
        </div>
      </div>

      {/* Show filtered cars */}
      <Cars data={filteredCars} />
      <Logos />
    </>
  );
}
