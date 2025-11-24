import Factcar from "../assets/image/factCar.png";
import Facttyre from "../assets/image/factTyre.png";
import Factcard from "./factcard";

import Carlogo from "../assets/image/carlogo.png";
import Icon from "../assets/image/Icon.png";
import Calendar1 from "../assets/image/calendar1.png";
import Vector1 from "../assets/image/Vector1.png";
import useFetchDetails from "../hooks/useFetchDetails";

const Fact = () => {
  const { details } = useFetchDetails();

  return (
    <>
      <div className="lg:h-120 max-w-screen h-250 md:h-150 bg-[#5937e0] m-18 rounded-3xl backdrop:blur-lg relative">
        <img
          src={Factcar}
          alt="Factcar"
          className="absolute lg:left-1/5 lg:top-1/6 top-1/5"
        />
        <img
          src={Facttyre}
          alt="Facttyre"
          className="absolute top-40 lg:top-1"
        />

        {/* Title & Description */}
        <div className="absolute lg:left-1/4 lg:w-150 m-5 p-5 text-center grid gap-6">
          <h1 className="text-5xl font-bold text-amber-50">Facts In Numbers</h1>
          <p className="text-amber-50">
            Over the years, we’ve built trust, comfort, and reliability for
            thousands of happy travelers. Here’s a glimpse of our journey and
            what makes us one of the most trusted car rental services in India.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 md:left-1/11 md:top-70 justify-between absolute lg:top-1/2 top-1/3 lg:right-1/9 left-15 m-2 gap-15">
          <Factcard
            Factimg={Carlogo}
            number={details ? `${details.cars_available}+` : "0"}
            facter="Cars Available"
          />

          <Factcard Factimg={Icon} number={details ? `${details.happy_clients}K+`:"0"} facter="Happy Customers" />

          <Factcard
            Factimg={Calendar1}
            number={details ? `${details.years_experience}+` : "0"}
            facter="Years of Service"
          />

          <Factcard Factimg={Vector1} number={details ? `${details.mils_driven}M+`:"0"} facter="Miles Driven" />
        </div>
      </div>
    </>
  );
};

export default Fact;
