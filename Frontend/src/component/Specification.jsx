import React, { useState,useEffect } from "react";
import { Link } from "react-router-dom";

import Img2 from "../assets/image/img2.png";
import D1 from "../assets/image/D1.png";
import D2 from "../assets/image/D2.png";
import D3 from "../assets/image/D3.png";

export default function Specification({carDetails}) {
  const [mainImage, setMainImage] = useState(carDetails?.car_image1);
  useEffect(() => {
  if (carDetails?.car_image1) {
    setMainImage(carDetails.car_image1);
  }
}, [carDetails]);
  return (
    <section className="max-w-7xl mx-auto px-6 py-28">
      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row justify-between gap-12 items-center">
        
        {/* Left Section - Car Details */}
        <div className="flex-1 flex flex-col justify-center -mt-8"> {/* shifted upward */}
          {/* Car Name and Price */}
          <h1 className="text-4xl font-bold mb-2">{carDetails?.car_name ? carDetails?.car_name : "Hyundai i20"} </h1>
          <p className="text-4xl text-[#6C3EFF] font-bold mb-6">
            {carDetails?.car_rent ? carDetails?.car_rent : "3000"}  <span className="text-gray-500 text-base font-normal">rs/ day</span>
          </p>

          {/* Car Image */}
          <div className="w-full max-w-[700px] h-[400px] flex items-center justify-center overflow-hidden">
            <img
  src={`http://127.0.0.1:8000${mainImage}?`}
  alt="Car"
  className="w-full h-full object-contain transition-all duration-300"
/>

          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 mt-4 justify-center">
  {[carDetails?.car_image1, carDetails?.car_image2, carDetails?.car_image3].map(
    (img, index) =>
      img && ( // ✅ skip empty images
        <div
          key={index}
          onClick={() => setMainImage(img)} // ✅ makes the thumbnail clickable
          className={`w-32 h-20 rounded-md overflow-hidden cursor-pointer border-2 
            ${mainImage === img ? "border-[#6C3EFF]" : "border-transparent"}`} // ✅ blue border if selected
        >
          <img
            src={`http://127.0.0.1:8000${img}`}
            alt={`thumb-${index}`}
            className="object-contain w-full h-full hover:scale-105 transition-transform duration-200" // ✅ hover zoom animation
          />
        </div>
      )
  )}
</div>

        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col justify-between h-full">
          {/* Technical Specs */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Technical Specification</h2>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Gear Box", value: carDetails?.car_gearbox ? carDetails?.car_gearbox : "Manual" },
                { label: "Fuel", value: carDetails?.car_fuel ? carDetails?.car_fuel : "Petrol" },
                { label: "Doors", value: carDetails?.car_doors ? carDetails?.car_doors : "4" },
                { label: "Air Conditioner", value: carDetails?.car_aircondition ? carDetails?.car_aircondition : "Yes"   },
                { label: "Seats", value: carDetails?.car_seats ? carDetails?.car_seats : "5" },
                { label: "Average", value: carDetails?.car_average ? carDetails?.car_average : "18 km/l"   },
              ].map((spec, i) => (
                <div key={i} className="bg-gray-100 p-5 rounded-xl">
                  <h4 className="font-semibold">{spec.label}</h4>
                  <p className="text-gray-600">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Rent Button */}
            
             <Link
          to="/booking"
          state={{ selectedCarId: carDetails?.id, selectedCarName: carDetails?.car_name }}
          className="bg-[#6C3EFF] text-white py-4 px-16 rounded-lg font-semibold cursor-pointer hover:bg-[#5a2fff] transition-all"
        >
          Rent Now
        </Link>
          </div>

          {/* Car Equipment */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-6">Car Equipment</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                "ABS",
                "Air Bags",
                "Cruise Control",
                "Air Conditioner",
                "Traction Control",
                "Parking Sensor",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#6C3EFF] flex items-center justify-center text-white text-sm font-bold">
                    ✓
                  </span>
                  <p className="text-gray-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
