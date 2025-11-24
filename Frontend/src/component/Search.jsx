import React, { useEffect, useState } from "react";
import Searching from "../assets/image/Searchcar.png";

const Search = () => {
  const [cityList, setCityList] = useState([]);
  const [searchCity, setSearchCity] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success", "error", or "warning"

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/rental_place_list/")
      .then((res) => res.json())
      .then((data) => setCityList(data))
      .catch((error) => console.error("Error fetching city list:", error));
  }, []);

  const handleSearch = () => {
    const trimmedCity = searchCity.trim();

    if (!trimmedCity) {
      setMessage("⚠️ Please enter a city name.");
      setMessageType("warning");
      return;
    }

    const isAvailable = cityList.some(
      (city) => city.rp_name?.toLowerCase() === trimmedCity.toLowerCase()
    );

    if (isAvailable) {
      setMessage(`✅ Available in ${trimmedCity.toUpperCase()}!`);
      setMessageType("success");
    } else {
      setMessage(`❌ Sorry, ${trimmedCity.toUpperCase()} is not available.`);
      setMessageType("error");
    }
  };

  return (
    <div className="lg:h-100 h-120 max-w-screen bg-[rgb(89,55,224)] m-18 rounded-3xl relative">
      <div className="lg:w-150 absolute lg:left-20 left-5 lg:top-10 md:top-16 top-10 text-amber-50 grid gap-10">
        <h1 className="lg:text-4xl md:text-4xl text-3xl font-extrabold">
          Enjoy every mile with perfect travel companions
        </h1>
        <p>
          Find the ideal car for your next adventure — whether it’s a weekend
          getaway, business trip, or family vacation. With flexible rental
          options and vehicles for every budget, we make your journey smooth,
          safe, and unforgettable.
        </p>

        {/* Search Input Box */}
        <div className="md:w-120 w-70 bg-amber-50 h-15 rounded-3xl md:p-4 p-2 flex items-center justify-between">
          <input
            type="text"
            placeholder="Check availability on City"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="text-black font-bold outline-none bg-transparent w-full md:w-80"
          />
          <button
            onClick={handleSearch}
            className="bg-[#ee9d1e] md:font-bold p-2 rounded-2xl md:w-28 w-15 md:h-11 hover:bg-[#f0ad3c] transition-all"
          >
            Search
          </button>
        </div>

        {/* Colorful message box */}
        {message && (
          <div
            className={`mt-3 px-4 py-3 rounded-2xl font-semibold text-center shadow-lg transition-all duration-500 ${
              messageType === "success"
                ? "bg-green-500 text-white border-2 border-green-300"
                : messageType === "error"
                ? "bg-red-500 text-white border-2 border-red-300"
                : "bg-yellow-400 text-black border-2 border-yellow-200"
            }`}
          >
            {message}
          </div>
        )}
      </div>

      <div className="absolute lg:top-20 lg:right-20 right-15 top-40 md:right-32">
        <img src={Searching} alt="search car" />
      </div>
    </div>
  );
};

export default Search;
