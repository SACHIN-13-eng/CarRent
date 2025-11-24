import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function BookForm() {
  const location = useLocation();
  const { selectedCarId, selectedCarName } = location.state || {};
  console.log("location.state =>", location.state);

  const [isCarName, setIsCarName] = useState([]);
  const [selectedCar, setSelectedCar] = useState({
    id: selectedCarId || "",
    name: selectedCarName || "",
  });

  const [isRentalPlace, setIsRentalPlace] = useState([]);
  const [selectedRentalPlace, setSelectedRentalPlace] = useState("");
  const [isReturnPlace, setIsReturnPlace] = useState([]);
  const [selectedReturnPlace, setSelectedReturnPlace] = useState("");
  const [rentalDate, setRentalDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); 

  useEffect(() => {
    const fetchData = async (url, setter) => {
      try {
        const response = await fetch(url);
        const data = await response.json();
        setter(data);
      } catch (error) {
        console.error("Error fetching:", error);
      }
    };
    fetchData("http://127.0.0.1:8000/api/cars_list/", setIsCarName);
    fetchData("http://127.0.0.1:8000/api/rental_place_list/", setIsRentalPlace);
    fetchData("http://127.0.0.1:8000/api/return_place_list/", setIsReturnPlace);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    //  If already submitting, block further actions
    if (isSubmitting) return;

    // --- Phone validation ---
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
      setMessage("❌ Please enter a valid 10-digit phone number");
      return;
    }

    // --- Date validation ---
    if (new Date(rentalDate) > new Date(returnDate)) {
      setMessage("❌ Rental date must be before the return date");
      return;
    }

    const bookingData = {
      car_name: selectedCar.id, // ✅ send ID not name
      email,
      name,
      mob_number: phone,
      rental_place: selectedRentalPlace,
      return_place: selectedReturnPlace,
      rental_date: rentalDate,
      return_date: returnDate,
    };

    //  Set submitting state to true before the API call
    setIsSubmitting(true); 


    try {
      const response = await fetch("http://127.0.0.1:8000/api/car_booking/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        setMessage("✅ Booking submitted successfully!");
        setSelectedCar({ id: "", name: "" });
        setName("");
        setEmail("");
        setPhone("");
        setSelectedRentalPlace("");
        setSelectedReturnPlace("");
        setRentalDate("");
        setReturnDate("");
      } else {
        const err = await response.json();
        setMessage("❌ Failed to submit booking: " + JSON.stringify(err));
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
      setMessage("❌ Error submitting booking");
    }
    finally {
      //  Reset submitting state after the API call completes
      setIsSubmitting(false); 
    }
  };

  return (
    <div className="flex justify-center items-center flex-col mt-5">
      <h1 className="pb-3 text-3xl font-bold text-center">Book Your Car</h1>

      <form className="grid gap-5 w-full max-w-md p-6" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={name}
          placeholder="Enter your name"
          required
          onChange={(e) => setName(e.target.value)}
          className="p-3 bg-gray-200 rounded-2xl text-gray-700"
        />

        <input
          type="email"
          name="email"
          value={email}
          placeholder="Enter your email"
          required
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 bg-gray-200 rounded-2xl text-gray-900"
        />

        <input
          type="tel"
          name="phone"
          value={phone}
          placeholder="Enter your mobile number"
          required
          onChange={(e) => setPhone(e.target.value)}
          className="p-3 bg-gray-200 rounded-2xl text-gray-900"
        />

        {/* Car select */}
        <select
          className="p-3 bg-gray-200 rounded-2xl text-gray-900"
          value={selectedCar.id}
          onChange={(e) => {
            const selected = isCarName.find(
              (c) => c.id === Number(e.target.value)
            );
            setSelectedCar({
              id: selected?.id || "",
              name: selected?.car_name || "",
            });
          }}
          required
        >
          <option value="">Select car</option>
          {isCarName.map((car) => (
            <option key={car.id} value={car.id}>
              {car.car_name}
            </option>
          ))}
        </select>

        {/* Rental Place */}
        <select
          className="p-3 bg-gray-200 rounded-2xl text-gray-900"
          value={selectedRentalPlace}
          onChange={(e) => setSelectedRentalPlace(e.target.value)}
          required
        >
          <option value="">Select rental place</option>
          {isRentalPlace.map((rp) => (
            <option key={rp.id} value={rp.id}>
              {rp.rp_name}
            </option>
          ))}
        </select>

        {/* Return Place */}
        <select
          className="p-3 bg-gray-200 rounded-2xl text-gray-900"
          value={selectedReturnPlace}
          onChange={(e) => setSelectedReturnPlace(e.target.value)}
          required
        >
          <option value="">Select return place</option>
          {isReturnPlace.map((rp) => (
            <option key={rp.id} value={rp.id}>
              {rp.ret_name}
            </option>
          ))}
        </select>

        {/* === Date Fields === */}
        <div className="flex justify-between gap-3">
          {/* Rental Date */}
          <div className="relative w-full">
            <input
              type="date"
              required
              id="rentalDate"
              value={rentalDate}
              onChange={(e) => setRentalDate(e.target.value)}
              className="peer w-full p-3 bg-gray-200 rounded-2xl text-gray-900 appearance-none focus:outline-none"
            />
            <label
              htmlFor="rentalDate"
              className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 transition-all duration-200 pointer-events-none
        ${rentalDate ? "opacity-0" : "opacity-100"}`}
            >
              Rental Date
            </label>
          </div>

          {/* Return Date */}
          <div className="relative w-full">
            <input
              type="date"
              required
              id="returnDate"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="peer w-full p-3 bg-gray-200 rounded-2xl text-gray-900 appearance-none focus:outline-none"
            />
            <label
              htmlFor="returnDate"
              className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 transition-all duration-200 pointer-events-none
        ${returnDate ? "opacity-0" : "opacity-100"}`}
            >
              Return Date
            </label>
          </div>
        </div>

        <button
          type="submit"
          
          disabled={isSubmitting} 
          className={`p-3 rounded-2xl text-white font-bold transition-all duration-300 
            // ✅ Add dynamic Tailwind classes for styling when disabled
            ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#ee9d1e] hover:bg-[#f0ad3c]'}`}
        >
          
          {isSubmitting ? 'Booking...' : 'Book Now'}
        </button>
      </form>

      {message && <p className="mt-5 text-lg text-gray-700">{message}</p>}
    </div>
  );
}
