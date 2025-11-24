// Details.jsx
import React, { useEffect, useState } from "react";
import Cars from "../component/cars.jsx";
import Specification from "../component/Specification.jsx";
import useFetchCars from "../hooks/useFetchCars.js";
import { useParams } from "react-router-dom";

export default function Details() {
  const { id } = useParams();
  const { cars } = useFetchCars();
  const [selectedCar, setSelectedCar] = useState(null);
  const [data, setData] = useState([]);
  const [remainingCars, setRemainingCars] = useState([]);
  

  useEffect(() => {
    if (cars.length > 0) {
      
      setData(cars);
    }
  }, [cars]);
   useEffect(() => {
    if (id && data.length > 0) {
      const others = cars.filter((car) => Number(id) !== car.id);
      setRemainingCars(others.slice(0, 6));
    }
  }, [id, data]);
  
  useEffect(() => {
    if (id && data.length > 0) {
      const selected = data?.find((car) => Number(id) === car.id);
      setSelectedCar(selected);
    }
  }, [id, data]);
  return (
    <>
      {selectedCar ? (
        <Specification carDetails={selectedCar} />
      ) : (
        <p>Loading...</p>
      )}
      <div className="text-4xl font-bold m-15">Other Cars</div>
      <Cars data={remainingCars} />
    </>
  );
}
