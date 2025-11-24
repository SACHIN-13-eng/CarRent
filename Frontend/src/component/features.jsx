import locPNG from "../assets/image/location.png";
import car2 from "../assets/image/car(2) 1.png";
import saving from "../assets/image/g135.png";
import feature from "../assets/image/map.png";

const Features = () => {
  return (
    <>
      {/* --- Top 3 Feature Cards --- */}
      <div className="flex flex-wrap justify-between gap-10 m-10">
        <div className="text-center grid gap-4 p-2 max-w-sm mx-auto">
          <div className="flex justify-center">
            <img src={locPNG} alt="location" />
          </div>
          <h1 className="font-bold text-3xl">Availability</h1>
          <p>
            Find a car whenever and wherever you need it. Our wide network of
            rental locations ensures vehicles are available near you — from city
            centers to airports and popular travel routes.
          </p>
        </div>

        <div className="text-center grid gap-4 p-2 max-w-sm mx-auto">
          <div className="flex justify-center">
            <img src={car2} alt="car2" />
          </div>
          <h1 className="font-bold text-3xl">Comfort</h1>
          <p>
            Enjoy a smooth and relaxing ride in our modern, fully serviced
            vehicles. Each car is equipped with air-conditioning, clean
            interiors, and spacious seating for your comfort.
          </p>
        </div>

        <div className="text-center grid gap-4 p-2 max-w-sm mx-auto">
          <div className="flex justify-center">
            <img src={saving} alt="saving" />
          </div>
          <h1 className="font-bold text-3xl">Savings</h1>
          <p>
            Get the best value for your money with transparent pricing, special
            offers, and no hidden charges. Save more when you book early or rent
            for longer durations.
          </p>
        </div>
      </div>

      {/* --- Detailed Feature Steps --- */}
      <div className="grid grid-cols-1 md:gap-10 lg:grid-cols-2 p-10">
        <div className="pl-20 mt-12">
          <img src={feature} alt="map feature" />
        </div>

        <div>
          <div className="pt-10 flex gap-5">
            <span className="inline-block h-8 w-8 bg-blue-800 text-center rounded-full text-white">
              1
            </span>
            <h1 className="text-2xl font-bold">Easy Online Booking</h1>
          </div>
          <div className="w-150 mt-2">
            <h1>
              Reserve your car in minutes using our seamless online booking
              system. Simply select your pickup location, date, and vehicle type
              — and you’re all set.
            </h1>
          </div>

          <div className="pt-10 flex gap-5">
            <span className="inline-block h-8 w-8 bg-blue-800 text-center rounded-full text-white">
              2
            </span>
            <h1 className="text-2xl font-bold">Verified Vehicles</h1>
          </div>
          <div className="w-150 mt-2">
            <h1>
              Every car goes through regular maintenance and inspection. We
              ensure 100% quality and safety before handing over the keys.
            </h1>
          </div>

          <div className="pt-10 flex gap-5">
            <span className="inline-block h-8 w-8 bg-blue-800 text-center rounded-full text-white">
              3
            </span>
            <h1 className="text-2xl font-bold">Flexible Rental Plans</h1>
          </div>
          <div className="w-150 mt-2">
            <h1>
              Choose hourly, daily, or weekly rental options according to your
              travel needs. Upgrade or extend your booking anytime with ease.
            </h1>
          </div>

          <div className="pt-10 flex gap-5">
            <span className="inline-block h-8 w-8 bg-blue-800 text-center rounded-full text-white">
              4
            </span>
            <h1 className="text-2xl font-bold">24/7 Customer Support</h1>
          </div>
          <div className="w-150 mt-2">
            <h1>
              Our support team is available around the clock to assist with
              bookings, queries, or roadside help — because your journey matters
              to us.
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Features;
