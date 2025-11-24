import bgImage from "../assets/image/bgimageherosection.png";
import { Link } from "react-router-dom";

const Looking = () => {
  return (
    <section className="relative bg-[rgb(89,55,224)] mx-4 my-10 rounded-3xl overflow-hidden flex flex-col lg:flex-row items-center justify-between">
      {/* Background image for mobile */}
      <div className="absolute inset-0 lg:hidden z-0">
        <img
          src={bgImage}
          alt="Car rental background"
          className="w-full h-full object-cover opacity-80"
        />
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Left Side - Text Content */}
      <div className="relative z-10 text-white px-6 py-10 sm:px-10 lg:px-16 flex-1">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Looking for a car?
          </h1>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            +91 96784 56310
          </h2>
        </div>

        <p className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-gray-100 max-w-xl">
          Find your perfect ride for any trip — from family vacations to city
          drives. Choose from a wide range of clean, comfortable, and affordable
          cars with flexible rentals and 24/7 support. Your next great journey
          starts right here.
        </p>

        <Link
          to="/booking"
          className="mt-6 bg-[#ee9d1e] hover:bg-[#f0ad3c] transition-all duration-300 font-semibold py-3 px-8 rounded-2xl text-sm sm:text-base inline-block"
        >
          Book Now
        </Link>
      </div>

      {/* Right Side - Image (Desktop) */}
      <div className="hidden lg:flex flex-1 justify-end items-center pr-10">
        <img
          src={bgImage}
          alt="Car rental illustration"
          className="w-[90%] h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default Looking;
