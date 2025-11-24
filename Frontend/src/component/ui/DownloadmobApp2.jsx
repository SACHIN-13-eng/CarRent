import React from "react";
import Phone from "../../assets/image/Mobile.png";
import Download1 from "../../assets/image/Download1.png";
import Download2 from "../../assets/image/Download2.png";

const MobApp2 = () => {
  return (
    <section className="flex flex-col items-center justify-center max-w-7xl mx-auto mt-32 mb-24 px-4 sm:px-8 lg:px-12 relative">
      {/* Purple Background Box */}
      <div className="relative w-full bg-[#6C3EFF] rounded-3xl flex flex-col lg:flex-row items-center justify-between py-16 lg:py-24 px-6 sm:px-10 md:px-16 overflow-visible">
        
        {/* Phone Image */}
        <div className="absolute -top-20 sm:-top-28 lg:-top-45 left-1/2 lg:left-16 transform -translate-x-1/2 lg:translate-x-0 z-20">
          <img
            src={Phone}
            alt="Car rental mobile app"
            className="w-[190px] sm:w-[250px]  lg:w-[390px] h-auto object-cover drop-shadow-2xl"
          />
        </div>

        {/* Right Section */}
        <div className="lg:ml-auto mt-60 sm:mt-72 md:mt-56 lg:mt-0 text-white flex flex-col justify-center z-10 lg:w-1/2 text-center lg:text-left">
          <span className="text-sm uppercase tracking-widest opacity-80">
            Anytime. Anywhere.
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-2 mb-3">
            Rent your next car with just a tap
          </h2>
          <p className="text-white/90 leading-relaxed max-w-md mx-auto lg:mx-0 text-sm sm:text-base">
            Discover the easiest way to book cars on the go. With our mobile app, 
            you can explore vehicle options, compare prices, manage bookings, and 
            unlock exclusive discounts — all from your smartphone. 
            Your perfect ride is just a few taps away!
          </p>

          {/* Download Buttons */}
          <div className="flex gap-4 sm:gap-6 mt-8 justify-center lg:justify-start flex-wrap">
            <img
              src={Download1}
              alt="Download on the App Store"
              className="cursor-pointer w-[120px] sm:w-[140px] hover:scale-105 transition-transform duration-300"
              onClick={() =>
                window.open("https://www.apple.com/app-store/", "_blank")
              }
            />
            <img
              src={Download2}
              alt="Get it on Google Play"
              className="cursor-pointer w-[120px] sm:w-[140px] hover:scale-105 transition-transform duration-300"
              onClick={() =>
                window.open("https://play.google.com", "_blank")
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobApp2;
