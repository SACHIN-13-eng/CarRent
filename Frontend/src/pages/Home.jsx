import React, { useEffect, useState } from "react";
import HeroSection from "../component/HeroSection";
import Features from "../component/features";
import Cars from "../component/cars";
import Fact from "../component/Facts";
import MobApp from "../component/DownloadMobApp";
import Search from "../component/Search";
import useFetchCars from "../hooks/useFetchCars";
import { Link } from "react-router-dom";

export default function Home() {
  const { cars } = useFetchCars();
  const [data, setData] = useState([]);

  useEffect(() => {
    if (cars.length > 0) {
      setData(cars.slice(0, 6));
    }
  }, [cars]);

  return (
    <>
      <HeroSection />
      <Features />

      {/* Heading + View All Button */}
      <div className="mt-20 mb-10 flex flex-col md:flex-row items-center justify-between gap-5 px-6 md:px-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center md:text-left leading-snug md:leading-tight max-w-2xl">
          Choose the car that suits you
        </h1>

        <Link to="/vehicles" className="w-full md:w-auto flex justify-center md:justify-end">
          <button className="font-semibold text-lg sm:text-xl md:text-2xl  px-6 py-3 rounded-2xl transition-all duration-300">
            View All →
          </button>
        </Link>
      </div>

      {/* Car Section */}
      <Cars data={data} />

      <Fact />
      <MobApp />
      <Search />
    </>
  );
}
